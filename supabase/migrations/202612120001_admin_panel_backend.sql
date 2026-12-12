-- Admin Panel Backend: subscriptions, feature gates, suspension, and audited admin RPCs.
begin;

alter table public.profiles
  add column if not exists is_suspended boolean not null default false,
  add column if not exists suspended_reason text not null default '';

revoke update on public.profiles from public, anon, authenticated;
grant update (full_name, target_year) on public.profiles to authenticated;

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tier text not null default 'free' check (tier in ('free', 'plus', 'pro')),
  status text not null default 'active' check (status in ('active', 'expired', 'cancelled')),
  expires_at timestamptz,
  notes text not null default '',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;
revoke all on public.subscriptions from public, anon, authenticated;
grant select on public.subscriptions to authenticated;

drop policy if exists subscriptions_select_own_or_admin on public.subscriptions;
create policy subscriptions_select_own_or_admin
  on public.subscriptions for select to authenticated
  using ((select auth.uid()) = user_id or (select private.is_admin()));

drop policy if exists subscriptions_admin_write on public.subscriptions;
create policy subscriptions_admin_write
  on public.subscriptions for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create table if not exists public.app_feature_gates (
  feature_key text primary key,
  label text not null,
  required_tier text not null default 'free' check (required_tier in ('free', 'plus', 'pro')),
  updated_at timestamptz not null default now()
);

alter table public.app_feature_gates enable row level security;
revoke all on public.app_feature_gates from public, anon, authenticated;
grant select on public.app_feature_gates to anon, authenticated;

drop policy if exists app_feature_gates_select_all on public.app_feature_gates;
create policy app_feature_gates_select_all
  on public.app_feature_gates for select to anon, authenticated
  using (true);

drop policy if exists app_feature_gates_admin_write on public.app_feature_gates;
create policy app_feature_gates_admin_write
  on public.app_feature_gates for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

insert into public.app_feature_gates (feature_key, label, required_tier) values
  ('slides', 'Chapter PDF Slides', 'free'),
  ('mindmaps', 'Interactive Mindmaps', 'free'),
  ('full_pyq_mocks', 'Full-Length PYQ Mocks', 'free'),
  ('unlimited_practice', 'Unlimited Chapter Practice', 'free')
on conflict (feature_key) do nothing;

create or replace function private.audit_role_change() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into private.role_audit(actor, target_id, previous_role, new_role)
    values (coalesce(auth.uid()::text, session_user), new.id, old.role, new.role);
  return new;
end $$;

create or replace function public.get_my_access_context()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  prof public.profiles%rowtype;
  sub public.subscriptions%rowtype;
  gates jsonb;
  effective_tier text := 'free';
begin
  select coalesce(jsonb_object_agg(feature_key, required_tier), '{}'::jsonb)
    into gates
    from public.app_feature_gates;

  if uid is null then
    return jsonb_build_object(
      'role', 'guest',
      'is_suspended', false,
      'suspended_reason', '',
      'tier', 'free',
      'subscription_status', 'active',
      'expires_at', null,
      'feature_gates', gates
    );
  end if;

  select * into prof from public.profiles where id = uid;
  select * into sub from public.subscriptions where user_id = uid;

  if sub.user_id is not null and sub.status = 'active'
     and (sub.expires_at is null or sub.expires_at > now()) then
    effective_tier := sub.tier;
  end if;

  return jsonb_build_object(
    'id', prof.id,
    'role', coalesce(prof.role, 'student'),
    'is_suspended', coalesce(prof.is_suspended, false),
    'suspended_reason', coalesce(prof.suspended_reason, ''),
    'tier', effective_tier,
    'subscription_status', coalesce(sub.status, 'active'),
    'expires_at', sub.expires_at,
    'feature_gates', gates
  );
end $$;

revoke all on function public.get_my_access_context() from public;
grant execute on function public.get_my_access_context() to anon, authenticated;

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

revoke all on function public.admin_list_users() from public, anon;
grant execute on function public.admin_list_users() to authenticated;

create or replace function public.admin_set_subscription(
  p_user_id uuid,
  p_tier text,
  p_status text,
  p_days_valid integer default null,
  p_notes text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_expires timestamptz;
begin
  if not (select private.is_admin()) then
    raise exception 'Admin privileges required.' using errcode = '42501';
  end if;
  if p_tier is null or p_tier not in ('free', 'plus', 'pro') then
    raise exception 'Invalid subscription tier.' using errcode = '22023';
  end if;
  if p_status is null or p_status not in ('active', 'expired', 'cancelled') then
    raise exception 'Invalid subscription status.' using errcode = '22023';
  end if;

  if p_tier = 'free' or p_days_valid is null or p_days_valid <= 0 then
    v_expires := null;
  else
    v_expires := now() + make_interval(days => p_days_valid);
  end if;

  insert into public.subscriptions (user_id, tier, status, expires_at, notes, updated_by, updated_at)
  values (p_user_id, p_tier, p_status, v_expires, coalesce(p_notes, ''), auth.uid(), now())
  on conflict (user_id) do update set
    tier = excluded.tier,
    status = excluded.status,
    expires_at = excluded.expires_at,
    notes = excluded.notes,
    updated_by = excluded.updated_by,
    updated_at = now();

  return jsonb_build_object(
    'user_id', p_user_id,
    'tier', p_tier,
    'status', p_status,
    'expires_at', v_expires
  );
end $$;

revoke all on function public.admin_set_subscription(uuid, text, text, integer, text) from public, anon;
grant execute on function public.admin_set_subscription(uuid, text, text, integer, text) to authenticated;

create or replace function public.admin_set_user_access(
  p_user_id uuid,
  p_role text,
  p_suspended boolean,
  p_reason text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
begin
  if not (select private.is_admin()) then
    raise exception 'Admin privileges required.' using errcode = '42501';
  end if;
  if p_role is null or p_role not in ('student', 'admin') then
    raise exception 'Role must be student or admin.' using errcode = '22023';
  end if;
  if actor = p_user_id and (p_role <> 'admin' or coalesce(p_suspended, false)) then
    raise exception 'Admins cannot demote or suspend their own active account.' using errcode = '42501';
  end if;

  update public.profiles
  set role = p_role,
      is_suspended = coalesce(p_suspended, false),
      suspended_reason = case when coalesce(p_suspended, false) then coalesce(p_reason, '') else '' end
  where id = p_user_id;

  if not found then
    raise exception 'Profile not found.' using errcode = 'P0002';
  end if;

  return jsonb_build_object(
    'id', p_user_id,
    'role', p_role,
    'is_suspended', coalesce(p_suspended, false)
  );
end $$;

revoke all on function public.admin_set_user_access(uuid, text, boolean, text) from public, anon;
grant execute on function public.admin_set_user_access(uuid, text, boolean, text) to authenticated;

create or replace function public.admin_set_feature_gate(
  p_feature_key text,
  p_required_tier text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not (select private.is_admin()) then
    raise exception 'Admin privileges required.' using errcode = '42501';
  end if;
  if p_required_tier is null or p_required_tier not in ('free', 'plus', 'pro') then
    raise exception 'Invalid required tier.' using errcode = '22023';
  end if;

  update public.app_feature_gates
  set required_tier = p_required_tier,
      updated_at = now()
  where feature_key = p_feature_key;

  if not found then
    raise exception 'Unknown feature key.' using errcode = 'P0002';
  end if;

  return jsonb_build_object('feature_key', p_feature_key, 'required_tier', p_required_tier);
end $$;

revoke all on function public.admin_set_feature_gate(text, text) from public, anon;
grant execute on function public.admin_set_feature_gate(text, text) to authenticated;

create or replace function public.admin_list_chapters()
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
    select jsonb_agg(
      to_jsonb(c) || jsonb_build_object(
        'has_synopsis', s.chapter_id is not null,
        'question_count', (select count(*) from public.questions q where q.chapter_id = c.id),
        'mindmap_count', (select count(*) from public.mindmaps m where m.chapter_id = c.id),
        'slides_filename', coalesce(cs.filename, ''),
        'slides_pages', coalesce(cs.page_count, 0)
      )
      order by c.subject, c.class_level, c.chapter_number
    )
    from public.chapters c
    left join public.synopses s on s.chapter_id = c.id
    left join public.chapter_slides cs on cs.chapter_id = c.id
  ), '[]'::jsonb);
end $$;

revoke all on function public.admin_list_chapters() from public, anon;
grant execute on function public.admin_list_chapters() to authenticated;

create or replace function public.admin_bulk_import_questions(
  p_chapter_id uuid,
  p_questions jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_subject text;
  v_item jsonb;
  v_count int := 0;
begin
  if not (select private.is_admin()) then
    raise exception 'Admin privileges required.' using errcode = '42501';
  end if;

  select subject into v_subject from public.chapters where id = p_chapter_id;
  if v_subject is null then
    raise exception 'Chapter not found.' using errcode = 'P0002';
  end if;

  if p_questions is null or jsonb_typeof(p_questions) <> 'array' then
    raise exception 'Expected JSON array of questions.' using errcode = '22023';
  end if;

  for v_item in select * from jsonb_array_elements(p_questions)
  loop
    insert into public.questions (
      chapter_id, subject, question_text, options, correct_index,
      explanation, pyq_year, difficulty
    ) values (
      p_chapter_id,
      coalesce(nullif(v_item->>'subject', ''), v_subject),
      coalesce(v_item->>'question_text', ''),
      coalesce(v_item->'options', '["Option A","Option B","Option C","Option D"]'::jsonb),
      greatest(0, least(3, coalesce((v_item->>'correct_index')::int, 0))),
      coalesce(v_item->>'explanation', ''),
      nullif(v_item->>'pyq_year', '')::int,
      case when (v_item->>'difficulty') in ('easy', 'medium', 'hard')
           then v_item->>'difficulty' else 'medium' end
    );
    v_count := v_count + 1;
  end loop;

  return jsonb_build_object('inserted', v_count);
end $$;

revoke all on function public.admin_bulk_import_questions(uuid, jsonb) from public, anon;
grant execute on function public.admin_bulk_import_questions(uuid, jsonb) to authenticated;

commit;
