-- Initial Bunny Store schema. Run once in the Supabase SQL Editor.
-- Apply signup_policy.sql afterward to restrict new accounts to @gmail.com.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'สมาชิก',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'สมาชิก'
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.get_public_member_counts()
returns table (account_count bigint, customer_count bigint)
language sql
stable
security definer
set search_path = ''
as $function$
  select
    count(*),
    count(*) filter (where role = 'customer')
  from public.profiles;
$function$;

revoke all on function public.get_public_member_counts() from public, anon, authenticated;
grant execute on function public.get_public_member_counts() to anon, authenticated;

create table if not exists public.categories (
  id text primary key,
  title text not null,
  subtitle text not null default '',
  art text not null default '',
  banner_url text,
  icon text not null default 'spark',
  color text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.categories
  add column if not exists banner_url text;

insert into public.categories (id, title, subtitle, art, icon, color, sort_order)
values
  ('creator', 'Creator Essentials', 'เครื่องมือสำหรับครีเอเตอร์', 'CREATOR PACK', 'spark', '', 1),
  ('design', 'Design Resources', 'สินทรัพย์ดิจิทัลสำหรับงานออกแบบ', 'DESIGN COLLECTION', 'palette', 'violet', 2),
  ('learning', 'Learning Library', 'ความรู้และเทมเพลตพร้อมใช้', 'LEARN & GROW', 'book', 'amber', 3)
on conflict (id) do update
set title = excluded.title,
    subtitle = excluded.subtitle,
    art = excluded.art,
    icon = excluded.icon,
    color = excluded.color,
    sort_order = excluded.sort_order;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references public.categories (id) on update cascade on delete restrict,
  title text not null,
  description text not null default '',
  price numeric(12, 2) not null check (price >= 0),
  old_price numeric(12, 2) check (old_price is null or old_price >= price),
  stock integer not null default 0 check (stock >= 0),
  tag text not null default 'สินค้าใหม่',
  icon text not null default 'spark',
  cover text not null default '',
  image_url text,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_store_listing_idx
  on public.products (status, category_id, created_at desc);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete restrict,
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'cancelled', 'refunded')),
  currency text not null default 'THB' check (currency = 'THB'),
  subtotal numeric(12, 2) not null default 0 check (subtotal >= 0),
  total numeric(12, 2) not null default 0 check (total >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_created_idx on public.orders (user_id, created_at desc);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  product_title text not null,
  unit_price numeric(12, 2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  line_total numeric(12, 2) not null check (line_total >= 0)
);

create index if not exists order_items_order_idx on public.order_items (order_id);

create table if not exists public.wallet_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete restrict,
  type text not null check (type in ('topup', 'purchase', 'refund', 'adjustment')),
  status text not null default 'pending' check (status in ('pending', 'posted', 'failed', 'reversed')),
  amount numeric(12, 2) not null check (amount <> 0),
  provider text,
  provider_reference text unique,
  order_id uuid references public.orders (id) on delete set null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists wallet_transactions_user_created_idx
  on public.wallet_transactions (user_id, created_at desc);

create or replace view public.wallet_balances
with (security_invoker = true)
as
  select user_id, coalesce(sum(amount), 0)::numeric(12, 2) as balance
  from public.wallet_transactions
  where status = 'posted'
  group by user_id;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.wallet_transactions enable row level security;

revoke all on public.profiles, public.categories, public.products,
  public.orders, public.order_items, public.wallet_transactions
  from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant select on public.categories, public.products to anon, authenticated;
grant select on public.orders, public.order_items, public.wallet_transactions to authenticated;
grant select on public.wallet_balances to authenticated;
grant insert, update, delete on public.categories, public.products to authenticated;

drop policy if exists "Profiles are visible to their owner or admins" on public.profiles;
create policy "Profiles are visible to their owner or admins"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.is_admin());

drop policy if exists "Users can update their display name" on public.profiles;
create policy "Users can update their display name"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()) or public.is_admin())
  with check (id = (select auth.uid()) or public.is_admin());

drop policy if exists "Active categories are public" on public.categories;
create policy "Active categories are public"
  on public.categories for select to anon, authenticated
  using (is_active or public.is_admin());

drop policy if exists "Admins can insert categories" on public.categories;
create policy "Admins can insert categories"
  on public.categories for insert to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update categories" on public.categories;
create policy "Admins can update categories"
  on public.categories for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete categories" on public.categories;
create policy "Admins can delete categories"
  on public.categories for delete to authenticated
  using (public.is_admin());

drop policy if exists "Active products are public" on public.products;
drop policy if exists "Store-visible products are public" on public.products;
create policy "Store-visible products are public"
  on public.products for select to anon, authenticated
  using (status in ('active', 'draft') or public.is_admin());

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products for insert to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete to authenticated
  using (public.is_admin());

drop policy if exists "Users can view their own orders" on public.orders;
create policy "Users can view their own orders"
  on public.orders for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

drop policy if exists "Users can view their own order items" on public.order_items;
create policy "Users can view their own order items"
  on public.order_items for select to authenticated
  using (
    exists (
      select 1
      from public.orders
      where orders.id = order_items.order_id
        and (orders.user_id = (select auth.uid()) or public.is_admin())
    )
  );

drop policy if exists "Users can view their own wallet transactions" on public.wallet_transactions;
create policy "Users can view their own wallet transactions"
  on public.wallet_transactions for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

-- After creating your account, promote it to admin from the SQL Editor:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
