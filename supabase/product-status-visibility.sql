drop policy if exists "Active products are public" on public.products;
drop policy if exists "Store-visible products are public" on public.products;

create policy "Store-visible products are public"
  on public.products for select to anon, authenticated
  using (status in ('active', 'draft') or public.is_admin());
