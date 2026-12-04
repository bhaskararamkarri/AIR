-- Replace inherited Supabase Data API grants with the application's access matrix.
begin;

insert into public.profiles (id, full_name, role)
select id, coalesce(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name'), 'student'
from auth.users
on conflict (id) do nothing;

revoke all on public.profiles, public.test_attempts, public.chapter_progress,
  public.question_bookmarks, public.study_activity, public.question_reports,
  public.chapters, public.synopses, public.mindmaps, public.questions
from public, anon, authenticated;

revoke update (id, full_name, role, target_year, created_at),
  insert (id, full_name, role, target_year, created_at)
  on public.profiles from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, target_year) on public.profiles to authenticated;
grant select, insert on public.test_attempts to authenticated;
grant select, insert, update, delete on public.chapter_progress, public.question_bookmarks,
  public.study_activity, public.question_reports to authenticated;
grant select on public.chapters, public.synopses, public.mindmaps, public.questions to anon;
grant select, insert, update, delete on public.chapters, public.synopses,
  public.mindmaps, public.questions to authenticated;

drop policy if exists profiles_insert_own_student on public.profiles;
drop policy if exists profiles_update_own_safe on public.profiles;
create policy profiles_update_own_safe on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists question_reports_insert_any on public.question_reports;
drop policy if exists question_reports_insert_own on public.question_reports;
create policy question_reports_insert_own on public.question_reports for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'open');

-- Ownership policies still apply. This additional condition covers identities
-- whose profile is missing, including through SECURITY INVOKER RPCs.
do $$
declare target text;
begin
  foreach target in array array['test_attempts','chapter_progress','question_bookmarks','study_activity','question_reports']
  loop
    execute format('drop policy if exists profile_required on public.%I', target);
    execute format('create policy profile_required on public.%I as restrictive for all to authenticated
      using (exists (select 1 from public.profiles where id = (select auth.uid())))
      with check (exists (select 1 from public.profiles where id = (select auth.uid())))', target);
  end loop;
end $$;

create table if not exists private.role_audit (
  id bigint generated always as identity primary key,
  actor text not null,
  target_id uuid not null,
  previous_role text not null,
  new_role text not null,
  changed_at timestamptz not null default clock_timestamp()
);
revoke all on private.role_audit from public, anon, authenticated, service_role;
create or replace function private.audit_role_change() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into private.role_audit(actor,target_id,previous_role,new_role)
    values (session_user,new.id,old.role,new.role);
  return new;
end $$;
revoke all on function private.audit_role_change() from public, anon, authenticated, service_role;
create or replace trigger audit_role_change after update of role on public.profiles
for each row when (old.role is distinct from new.role) execute function private.audit_role_change();

create or replace function private.change_account_role(target_id uuid, new_role text)
returns void language plpgsql security invoker set search_path = '' as $$
declare previous text;
begin
  if new_role is null or new_role not in ('student','admin') then
    raise exception 'Expected student or admin' using errcode = '22023';
  end if;
  select p.role into strict previous from public.profiles p where p.id = target_id for update;
  if previous <> new_role then
    update public.profiles set role = new_role where id = target_id;
  end if;
end $$;
revoke all on function private.change_account_role(uuid,text) from public, anon, authenticated, service_role;

-- Private buckets apply RLS on each download. An upload becomes readable
-- once a published chapter references that exact object.
update storage.buckets set public = false where id in ('mindmaps','question-images');
drop policy if exists public_read_mindmaps_and_question_images on storage.objects;
create policy public_read_mindmaps_and_question_images on storage.objects for select to anon, authenticated
using (bucket_id in ('mindmaps','question-images') and (
  (select private.is_admin()) or
  (bucket_id = 'mindmaps' and exists (
    select 1 from public.mindmaps m join public.chapters c on c.id = m.chapter_id
    where c.is_published and (m.file_url = 'storage://mindmaps/' || storage.objects.name or
      split_part(m.file_url, '/storage/v1/object/public/mindmaps/', 2) = storage.objects.name)
  )) or
  (bucket_id = 'question-images' and exists (
    select 1 from public.questions q join public.chapters c on c.id = q.chapter_id
    where c.is_published and (q.image_url = 'storage://question-images/' || storage.objects.name or
      split_part(q.image_url, '/storage/v1/object/public/question-images/', 2) = storage.objects.name)
  ))
));

commit;
