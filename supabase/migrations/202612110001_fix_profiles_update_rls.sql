-- Fix recursive RLS policy on public.profiles UPDATE and lock immutable columns to authenticated role.
begin;

revoke update on public.profiles from public, anon, authenticated;
grant update (full_name, target_year)
  on public.profiles to authenticated;

drop policy if exists profiles_update_own_safe on public.profiles;
create policy profiles_update_own_safe
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id or (select private.is_admin()))
  with check ((select auth.uid()) = id or (select private.is_admin()));

commit;
