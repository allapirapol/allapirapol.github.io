-- Apply once to an existing project to show aggregate storefront counts.
-- These functions return counts only and do not expose customer data.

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

create or replace function public.get_public_product_sales()
returns table (product_id uuid, sold_count bigint)
language sql
stable
security definer
set search_path = ''
as $function$
  select order_item.product_id, sum(order_item.quantity)::bigint
  from public.order_items as order_item
  join public.orders as order_record on order_record.id = order_item.order_id
  where order_record.status = 'paid'
    and order_item.product_id is not null
  group by order_item.product_id;
$function$;

revoke all on function public.get_public_product_sales() from public, anon, authenticated;
grant execute on function public.get_public_product_sales() to anon, authenticated;

notify pgrst, 'reload schema';
