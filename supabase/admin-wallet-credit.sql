-- Run after schema.sql to enable admin-issued, non-withdrawable store credit.

create or replace function public.admin_grant_wallet_credit(
  p_email text,
  p_amount numeric
)
returns table (user_id uuid, balance numeric)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_admin_id uuid := auth.uid();
  v_target_user_id uuid;
  v_balance numeric;
begin
  if v_admin_id is null or not public.is_admin() then
    raise exception 'เฉพาะแอดมินเท่านั้นที่ให้เครดิตสมาชิกได้';
  end if;
  if nullif(btrim(p_email), '') is null then
    raise exception 'กรุณากรอกอีเมลบัญชีผู้รับ';
  end if;
  if p_amount is null
    or p_amount <= 0
    or p_amount > 9999999999.99
    or p_amount <> round(p_amount, 2) then
    raise exception 'จำนวนเครดิตต้องมากกว่า 0 และไม่เกิน 2 ตำแหน่งทศนิยม';
  end if;

  select auth_user.id
  into v_target_user_id
  from auth.users as auth_user
  where lower(auth_user.email) = lower(btrim(p_email));
  if not found then
    raise exception 'ไม่พบบัญชี';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_target_user_id::text, 0)
  );

  select coalesce(sum(wallet_entry.amount), 0)
  into v_balance
  from public.wallet_transactions as wallet_entry
  where wallet_entry.user_id = v_target_user_id
    and wallet_entry.status = 'posted';
  if v_balance + p_amount > 9999999999.99 then
    raise exception 'ยอดเครดิตเกินขีดจำกัดของกระเป๋าเงิน';
  end if;

  insert into public.wallet_transactions (
    user_id,
    type,
    status,
    amount,
    note
  )
  values (
    v_target_user_id,
    'adjustment',
    'posted',
    p_amount,
    'เครดิตที่แอดมินมอบให้'
  );

  select coalesce(sum(wallet_entry.amount), 0)
  into v_balance
  from public.wallet_transactions as wallet_entry
  where wallet_entry.user_id = v_target_user_id
    and wallet_entry.status = 'posted';

  return query select v_target_user_id, v_balance;
end;
$function$;

revoke all on function public.admin_grant_wallet_credit(text, numeric) from public, anon, authenticated;
grant execute on function public.admin_grant_wallet_credit(text, numeric) to authenticated;

create or replace function public.admin_search_wallet_recipients(p_query text)
returns table (display_name text, email text)
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_admin_id uuid := auth.uid();
  v_query text := btrim(coalesce(p_query, ''));
begin
  if v_admin_id is null or not public.is_admin() then
    raise exception 'เฉพาะแอดมินเท่านั้นที่ค้นหาบัญชีสมาชิกได้';
  end if;
  if length(v_query) < 2 then
    return;
  end if;

  return query
  select
    member_profile.display_name::text,
    auth_user.email::text
  from public.profiles as member_profile
  join auth.users as auth_user
    on auth_user.id = member_profile.id
  where auth_user.email is not null
    and (
      pg_catalog.strpos(pg_catalog.lower(member_profile.display_name), pg_catalog.lower(v_query)) > 0
      or pg_catalog.strpos(pg_catalog.lower(auth_user.email), pg_catalog.lower(v_query)) > 0
    )
  order by
    case
      when pg_catalog.lower(auth_user.email) = pg_catalog.lower(v_query) then 0
      when pg_catalog.lower(member_profile.display_name) = pg_catalog.lower(v_query) then 1
      else 2
    end,
    member_profile.display_name,
    auth_user.email
  limit 8;
end;
$function$;

revoke all on function public.admin_search_wallet_recipients(text) from public, anon, authenticated;
grant execute on function public.admin_search_wallet_recipients(text) to authenticated;

notify pgrst, 'reload schema';
