-- Apply after schema.sql to allow new accounts only with @gmail.com addresses.
-- Supabase Auth already prevents registering the exact same email more than once.

create or replace function public.require_gmail_signup()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is null or new.email !~* '^[^@[:space:]]+@gmail[.]com$' then
    raise exception 'สมัครสมาชิกได้เฉพาะอีเมลที่ลงท้ายด้วย @gmail.com';
  end if;
  return new;
end;
$$;

revoke all on function public.require_gmail_signup() from public, anon, authenticated;

drop trigger if exists require_gmail_signup_email on auth.users;
create trigger require_gmail_signup_email
  before insert on auth.users
  for each row execute function public.require_gmail_signup();
