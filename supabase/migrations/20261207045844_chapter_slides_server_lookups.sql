-- The slide publication endpoint verifies the caller's stored role and target chapter.
grant select (id, role) on table public.profiles to service_role;
grant select (id) on table public.chapters to service_role;
