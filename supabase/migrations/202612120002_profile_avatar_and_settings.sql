-- Profile Picture Upload (avatars bucket + RLS), Extended Profile Preferences, and Admin User Avatar Sync.
begin;

alter table public.profiles
  add column if not exists avatar_url text not null default '',
  add column if not exists bio text not null default '',
  add column if not exists prep_track text not null default ''
    check (prep_track in ('', 'class_11', 'class_12', 'dropper')),
  add column if not exists daily_goal integer not null default 45
    check (daily_goal between 5 and 300);

revoke update on public.profiles from public, anon, authenticated;
grant update (full_name, target_year, avatar_url, bio, prep_track, daily_goal)
  on public.profiles to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatars',
  'avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists avatars_public_select on storage.objects;
create policy avatars_public_select
  on storage.objects for select to public
  using (bucket_id = 'avatars');

drop policy if exists avatars_owner_insert on storage.objects;
create policy avatars_owner_insert
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists avatars_owner_update on storage.objects;
create policy avatars_owner_update
  on storage.objects for update to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists avatars_owner_delete on storage.objects;
create policy avatars_owner_delete
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create or replace function public.admin_list_users()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not (select private.is_admin()) then
    raise exception 'Admin privileges required.' using errcode = '42501';
  end if;

  return coalesce((
    select jsonb_agg(row_json order by created_at desc)
    from (
      select
        p.created_at,
        jsonb_build_object(
          'id', p.id,
          'full_name', coalesce(nullif(trim(p.full_name), ''), nullif(trim(u.raw_user_meta_data->>'full_name'), ''), 'AIR Aspirant'),
          'avatar_url', coalesce(nullif(trim(p.avatar_url), ''), nullif(trim(u.raw_user_meta_data->>'avatar_url'), ''), nullif(trim(u.raw_user_meta_data->>'picture'), ''), ''),
          'bio', coalesce(p.bio, ''),
          'prep_track', coalesce(p.prep_track, ''),
          'daily_goal', coalesce(p.daily_goal, 45),
          'email', coalesce(u.email, ''),
          'phone', coalesce(u.phone, ''),
          'role', p.role,
          'target_year', p.target_year,
          'is_suspended', coalesce(p.is_suspended, false),
          'suspended_reason', coalesce(p.suspended_reason, ''),
          'last_sign_in_at', u.last_sign_in_at,
          'created_at', p.created_at,
          'tier', coalesce(s.tier, 'free'),
          'subscription_status', coalesce(s.status, 'active'),
          'expires_at', s.expires_at,
          'subscription_notes', coalesce(s.notes, ''),
          'attempt_count', (select count(*) from public.test_attempts ta where ta.user_id = p.id),
          'avg_accuracy', coalesce((select round(avg(ta.accuracy))::int from public.test_attempts ta where ta.user_id = p.id), 0)
        ) as row_json
      from public.profiles p
      left join auth.users u on u.id = p.id
      left join public.subscriptions s on s.user_id = p.id
    ) sub
  ), '[]'::jsonb);
end $$;

commit;
