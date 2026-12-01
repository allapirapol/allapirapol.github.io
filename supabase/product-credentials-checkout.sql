-- Run after schema.sql and admin-products.sql in the Supabase SQL Editor.

alter table public.products
  add column if not exists credentials_enabled boolean not null default false;

alter table public.orders
  add column if not exists checkout_request_id uuid;

create unique index if not exists orders_checkout_request_idx
  on public.orders (user_id, checkout_request_id)
  where checkout_request_id is not null;

create table if not exists public.product_credentials (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products (id) on delete set null,
  order_item_id uuid references public.order_items (id) on delete restrict,
  id_name text not null check (length(btrim(id_name)) between 1 and 500),
  id_password text not null check (length(id_password) between 1 and 500),
  email_name text not null check (length(btrim(email_name)) between 1 and 500),
  email_password text not null check (length(email_password) between 1 and 500),
  created_at timestamptz not null default now(),
  check (product_id is not null or order_item_id is not null)
);

create index if not exists product_credentials_available_idx
  on public.product_credentials (product_id, created_at, id)
  where order_item_id is null;

create index if not exists product_credentials_order_item_idx
  on public.product_credentials (order_item_id)
  where order_item_id is not null;

alter table public.product_credentials enable row level security;
revoke all on public.product_credentials from public, anon, authenticated;
grant select on public.product_credentials to authenticated;

drop policy if exists "Admins manage product credentials" on public.product_credentials;
create policy "Admins manage product credentials"
  on public.product_credentials for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- Remove unsold credentials before the product FK clears product_id; purchased credentials stay tied to their order item.
create or replace function public.cleanup_unassigned_product_credentials_before_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  delete from public.product_credentials
  where product_id = old.id
    and order_item_id is null;
  return old;
end;
$function$;

revoke all on function public.cleanup_unassigned_product_credentials_before_delete() from public, anon, authenticated;
drop trigger if exists cleanup_unassigned_product_credentials on public.products;
create trigger cleanup_unassigned_product_credentials
  before delete on public.products
  for each row
  execute function public.cleanup_unassigned_product_credentials_before_delete();

create or replace function public.admin_set_product_credentials(
  p_product_id uuid,
  p_enabled boolean,
  p_credentials jsonb
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_count integer;
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'เฉพาะแอดมินเท่านั้นที่จัดการข้อมูลบัญชีสินค้าได้';
  end if;
  if p_enabled is null then
    raise exception 'สถานะข้อมูลบัญชีไม่ถูกต้อง';
  end if;
  if p_credentials is null then
    raise exception 'รูปแบบข้อมูลบัญชีไม่ถูกต้อง';
  end if;
  if jsonb_typeof(p_credentials) <> 'array' then
    raise exception 'รูปแบบข้อมูลบัญชีไม่ถูกต้อง';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_credentials) as credential(
      id_name text,
      id_password text,
      email_name text,
      email_password text
    )
    where nullif(btrim(credential.id_name), '') is null
      or nullif(credential.id_password, '') is null
      or nullif(btrim(credential.email_name), '') is null
      or nullif(credential.email_password, '') is null
      or length(credential.id_name) > 500
      or length(credential.id_password) > 500
      or length(credential.email_name) > 500
      or length(credential.email_password) > 500
  ) then
    raise exception 'กรอกข้อมูลบัญชีให้ครบทั้ง 4 ช่องและไม่เกิน 500 ตัวอักษร';
  end if;

  perform 1
  from public.products
  where id = p_product_id
  for update;
  if not found then
    raise exception 'ไม่พบสินค้าที่ต้องการจัดการ';
  end if;

  delete from public.product_credentials
  where product_id = p_product_id
    and order_item_id is null;

  if p_enabled then
    insert into public.product_credentials (
      product_id,
      id_name,
      id_password,
      email_name,
      email_password
    )
    select
      p_product_id,
      credential.id_name,
      credential.id_password,
      credential.email_name,
      credential.email_password
    from jsonb_to_recordset(p_credentials) as credential(
      id_name text,
      id_password text,
      email_name text,
      email_password text
    );
    v_count := jsonb_array_length(p_credentials);
    update public.products
    set credentials_enabled = true,
        stock = v_count
    where id = p_product_id;
  else
    update public.products
    set credentials_enabled = false
    where id = p_product_id;
  end if;
end;
$function$;

revoke all on function public.admin_set_product_credentials(uuid, boolean, jsonb) from public, anon, authenticated;
grant execute on function public.admin_set_product_credentials(uuid, boolean, jsonb) to authenticated;

create or replace function public.admin_add_product_credential(
  p_product_id uuid,
  p_id_name text,
  p_id_password text,
  p_email_name text,
  p_email_password text
)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_product public.products%rowtype;
  v_available_credentials integer;
  v_new_stock integer;
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'เฉพาะแอดมินเท่านั้นที่เพิ่มข้อมูลบัญชีสินค้าได้';
  end if;
  if nullif(btrim(p_id_name), '') is null
    or nullif(btrim(p_id_password), '') is null
    or nullif(btrim(p_email_name), '') is null
    or nullif(btrim(p_email_password), '') is null
    or length(p_id_name) > 500
    or length(p_id_password) > 500
    or length(p_email_name) > 500
    or length(p_email_password) > 500 then
    raise exception 'กรอกข้อมูลบัญชีให้ครบทั้ง 4 ช่อง และไม่เกิน 500 ตัวอักษร';
  end if;

  select *
  into v_product
  from public.products
  where id = p_product_id
  for update;
  if not found then
    raise exception 'ไม่พบสินค้าที่ต้องการเพิ่มสต็อก';
  end if;
  if v_product.credentials_enabled then
    select count(*) into v_available_credentials
    from public.product_credentials
    where product_id = p_product_id
      and order_item_id is null;
    if v_available_credentials <> v_product.stock then
      raise exception 'สต็อกกับข้อมูลบัญชีไม่ตรงกัน กรุณาแก้ไขสินค้าและโหลดข้อมูลใหม่';
    end if;
  else
    select count(*) into v_available_credentials
    from public.product_credentials
    where product_id = p_product_id
      and order_item_id is null;
    if v_product.stock <> 0 or v_available_credentials <> 0 then
      raise exception 'สินค้านี้มีสต็อกเดิม กรุณาเปิดใช้ข้อมูลบัญชีและจัดชุดข้อมูลให้ครบก่อน';
    end if;
  end if;

  insert into public.product_credentials (
    product_id,
    id_name,
    id_password,
    email_name,
    email_password
  )
  values (
    p_product_id,
    p_id_name,
    p_id_password,
    p_email_name,
    p_email_password
  );

  update public.products
  set credentials_enabled = true,
      stock = stock + 1
  where id = p_product_id
  returning stock into v_new_stock;

  return v_new_stock;
end;
$function$;

revoke all on function public.admin_add_product_credential(uuid, text, text, text, text) from public, anon, authenticated;
grant execute on function public.admin_add_product_credential(uuid, text, text, text, text) to authenticated;

create or replace function public.admin_add_product_stock(
  p_product_id uuid,
  p_quantity integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_product public.products%rowtype;
  v_new_stock integer;
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'เฉพาะแอดมินเท่านั้นที่เพิ่มสต็อกสินค้าได้';
  end if;
  if p_quantity is null or p_quantity < 1 then
    raise exception 'จำนวนสินค้าที่เพิ่มต้องเป็นเลขจำนวนเต็มตั้งแต่ 1 ขึ้นไป';
  end if;

  select *
  into v_product
  from public.products
  where id = p_product_id
  for update;
  if not found then
    raise exception 'ไม่พบสินค้าที่ต้องการเพิ่มสต็อก';
  end if;
  if v_product.credentials_enabled then
    raise exception 'สินค้านี้ต้องเพิ่มข้อมูลบัญชีต่อชิ้น ไม่สามารถเพิ่มสต็อกเปล่าได้';
  end if;
  if p_quantity > 2147483647 - v_product.stock then
    raise exception 'จำนวนสต็อกเกินขีดจำกัด';
  end if;

  update public.products
  set stock = stock + p_quantity
  where id = p_product_id
  returning stock into v_new_stock;
  return v_new_stock;
end;
$function$;

revoke all on function public.admin_add_product_stock(uuid, integer) from public, anon, authenticated;
grant execute on function public.admin_add_product_stock(uuid, integer) to authenticated;

create or replace function public.checkout_with_wallet(p_items jsonb, p_request_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_line record;
  v_product public.products%rowtype;
  v_credential record;
  v_balance numeric(12, 2);
  v_total numeric(12, 2) := 0;
  v_order_id uuid;
  v_existing_status text;
  v_order_item_id uuid;
  v_available_credentials integer;
begin
  if v_user_id is null then
    raise exception 'กรุณาเข้าสู่ระบบก่อนชำระเงิน';
  end if;
  if p_request_id is null then
    raise exception 'ไม่พบรหัสคำสั่งซื้อ กรุณาลองใหม่';
  end if;
  if p_items is null then
    raise exception 'ตะกร้าสินค้าว่าง';
  end if;
  if jsonb_typeof(p_items) <> 'array' then
    raise exception 'รายการสินค้าในตะกร้าไม่ถูกต้อง';
  end if;
  if jsonb_array_length(p_items) = 0 then
    raise exception 'ตะกร้าสินค้าว่าง';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_items) as item(product_id uuid, quantity integer)
    where item.product_id is null
      or item.quantity is null
      or item.quantity < 1
  ) then
    raise exception 'รายการสินค้าในตะกร้าไม่ถูกต้อง';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  select id, status
  into v_order_id, v_existing_status
  from public.orders
  where user_id = v_user_id
    and checkout_request_id = p_request_id;
  if found then
    if v_existing_status <> 'paid' then
      raise exception 'รหัสคำสั่งซื้อนี้ถูกใช้ไปแล้ว กรุณาตรวจสอบรายการซื้อ';
    end if;
    return v_order_id;
  end if;

  for v_line in
    select item.product_id, sum(item.quantity)::integer as quantity
    from jsonb_to_recordset(p_items) as item(product_id uuid, quantity integer)
    group by item.product_id
    order by item.product_id
  loop
    select *
    into v_product
    from public.products
    where id = v_line.product_id
    for update;
    if not found then
      raise exception 'มีสินค้าที่ไม่พร้อมจำหน่ายในตะกร้า';
    end if;
    if v_product.status <> 'active' then
      raise exception 'มีสินค้าที่ไม่พร้อมจำหน่ายในตะกร้า';
    end if;
    if v_product.stock < v_line.quantity then
      raise exception 'สินค้า "%" มีสต็อกไม่เพียงพอ', v_product.title;
    end if;
    if v_product.credentials_enabled then
      select count(*) into v_available_credentials
      from public.product_credentials
      where product_id = v_product.id
        and order_item_id is null;
      if v_available_credentials < v_line.quantity then
        raise exception 'สินค้า "%" มีข้อมูลบัญชีไม่เพียงพอ', v_product.title;
      end if;
    end if;
    v_total := v_total + v_product.price * v_line.quantity;
  end loop;

  select coalesce(sum(wallet_entry.amount), 0)
  into v_balance
  from public.wallet_transactions as wallet_entry
  where wallet_entry.user_id = v_user_id
    and wallet_entry.status = 'posted';
  if v_balance < v_total then
    raise exception 'เครดิตไม่เพียงพอ (คงเหลือ %฿, ต้องใช้ %฿)', v_balance, v_total;
  end if;

  insert into public.orders (user_id, status, subtotal, total, checkout_request_id)
  values (v_user_id, 'paid', v_total, v_total, p_request_id)
  returning id into v_order_id;

  for v_line in
    select item.product_id, sum(item.quantity)::integer as quantity
    from jsonb_to_recordset(p_items) as item(product_id uuid, quantity integer)
    group by item.product_id
    order by item.product_id
  loop
    select *
    into v_product
    from public.products
    where id = v_line.product_id;

    insert into public.order_items (
      order_id,
      product_id,
      product_title,
      unit_price,
      quantity,
      line_total
    )
    values (
      v_order_id,
      v_product.id,
      v_product.title,
      v_product.price,
      v_line.quantity,
      v_product.price * v_line.quantity
    )
    returning id into v_order_item_id;

    if v_product.credentials_enabled then
      for v_credential in
        select credential.id
        from public.product_credentials as credential
        where credential.product_id = v_product.id
          and credential.order_item_id is null
        order by credential.created_at, credential.id
        limit v_line.quantity
        for update
      loop
        update public.product_credentials
        set order_item_id = v_order_item_id
        where id = v_credential.id;
      end loop;
    end if;

    update public.products
    set stock = stock - v_line.quantity
    where id = v_product.id;
  end loop;

  if v_total > 0 then
    insert into public.wallet_transactions (
      user_id,
      type,
      status,
      amount,
      order_id,
      note
    )
    values (
      v_user_id,
      'purchase',
      'posted',
      -v_total,
      v_order_id,
      'ชำระค่าสินค้าด้วยเครดิต'
    );
  end if;

  return v_order_id;
end;
$function$;

revoke all on function public.checkout_with_wallet(jsonb, uuid) from public, anon, authenticated;
grant execute on function public.checkout_with_wallet(jsonb, uuid) to authenticated;

create or replace function public.get_my_purchase_credentials()
returns table (
  order_id uuid,
  product_title text,
  created_at timestamptz,
  id_name text,
  id_password text,
  email_name text,
  email_password text
)
language sql
stable
security definer
set search_path = ''
as $function$
  select
    customer_order.id,
    item.product_title,
    customer_order.created_at,
    credential.id_name,
    credential.id_password,
    credential.email_name,
    credential.email_password
  from public.product_credentials as credential
  join public.order_items as item
    on item.id = credential.order_item_id
  join public.orders as customer_order
    on customer_order.id = item.order_id
  where customer_order.user_id = auth.uid()
    and customer_order.status = 'paid'
  order by customer_order.created_at desc, credential.created_at, credential.id;
$function$;

revoke all on function public.get_my_purchase_credentials() from public, anon, authenticated;
grant execute on function public.get_my_purchase_credentials() to authenticated;

create or replace function public.get_my_order_item_credentials()
returns table (
  order_item_id uuid,
  id_name text,
  id_password text,
  email_name text,
  email_password text
)
language sql
stable
security definer
set search_path = ''
as $function$
  select
    item.id,
    credential.id_name,
    credential.id_password,
    credential.email_name,
    credential.email_password
  from public.product_credentials as credential
  join public.order_items as item
    on item.id = credential.order_item_id
  join public.orders as customer_order
    on customer_order.id = item.order_id
  where customer_order.user_id = auth.uid()
    and customer_order.status = 'paid'
  order by customer_order.created_at desc, credential.created_at, credential.id;
$function$;

revoke all on function public.get_my_order_item_credentials() from public, anon, authenticated;
grant execute on function public.get_my_order_item_credentials() to authenticated;

notify pgrst, 'reload schema';
