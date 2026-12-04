begin;

-- ============================================================================
-- NEET-UG All-in-One Student Portal: Supabase PostgreSQL Schema & RLS
-- ============================================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. TABLES
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  target_year INT CHECK (target_year IS NULL OR (target_year >= 2024 AND target_year <= 2035)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject TEXT NOT NULL CHECK (subject IN ('physics', 'chemistry', 'botany', 'zoology')),
  class_level INT NOT NULL CHECK (class_level IN (11, 12)),
  chapter_number INT NOT NULL CHECK (chapter_number > 0),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS public.synopses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL UNIQUE REFERENCES public.chapters(id) ON DELETE CASCADE,
  markdown_content TEXT NOT NULL DEFAULT '',
  trap_lines JSONB NOT NULL DEFAULT '[]'::jsonb,
  revision_capsule JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mindmaps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('mermaid', 'reactflow', 'image', 'pdf')),
  code_or_json TEXT,
  file_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
  subject TEXT NOT NULL CHECK (subject IN ('physics', 'chemistry', 'botany', 'zoology')),
  pyq_year INT CHECK (pyq_year IS NULL OR (pyq_year >= 1988 AND pyq_year <= 2035)),
  question_text TEXT NOT NULL,
  image_url TEXT,
  options JSONB NOT NULL CHECK (jsonb_typeof(options) = 'array' AND jsonb_array_length(options) = 4),
  correct_index INT NOT NULL CHECK (correct_index BETWEEN 0 AND 3),
  explanation TEXT NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard'))
);

CREATE TABLE IF NOT EXISTS public.test_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  mode TEXT NOT NULL CHECK (mode IN ('full_pyq', 'chapter_drill')),
  reference_id TEXT NOT NULL,
  score INT NOT NULL,
  max_score INT NOT NULL,
  accuracy NUMERIC(5,2) NOT NULL,
  time_taken_sec INT NOT NULL CHECK (time_taken_sec >= 0),
  responses JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. INDEXES
-- ----------------------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_chapters_subject_class_pub
  ON public.chapters(subject, class_level, is_published);

CREATE INDEX IF NOT EXISTS idx_mindmaps_chapter
  ON public.mindmaps(chapter_id);

CREATE INDEX IF NOT EXISTS idx_questions_chapter
  ON public.questions(chapter_id);

CREATE INDEX IF NOT EXISTS idx_questions_subject_year
  ON public.questions(subject, pyq_year);

CREATE INDEX IF NOT EXISTS idx_test_attempts_user_created
  ON public.test_attempts(user_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 3. HELPER FUNCTIONS & TRIGGERS
-- ----------------------------------------------------------------------------

CREATE SCHEMA IF NOT EXISTS private;

CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, target_year)
  VALUES (
    NEW.id,
    COALESCE(
      NULLIF(NEW.raw_user_meta_data ->> 'full_name', ''),
      NULLIF(NEW.raw_user_meta_data ->> 'name', ''),
      NULLIF(NEW.phone, ''),
      ''
    ),
    'student',
    NULL
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.touch_synopses_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER trg_synopses_updated_at
  BEFORE UPDATE ON public.synopses
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_synopses_updated_at();

-- ----------------------------------------------------------------------------
-- 4. GRANTS & ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT USAGE ON SCHEMA private TO anon, authenticated;
GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated;


ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.synopses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mindmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;

-- PROFILES
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_select_own_or_admin') THEN
    CREATE POLICY "profiles_select_own_or_admin"
      ON public.profiles FOR SELECT
      USING ((SELECT auth.uid()) = id OR private.is_admin());
  END IF;



  -- CHAPTERS
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'chapters' AND policyname = 'chapters_public_select_published') THEN
    CREATE POLICY "chapters_public_select_published"
      ON public.chapters FOR SELECT
      USING (is_published = TRUE OR private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'chapters' AND policyname = 'chapters_admin_insert') THEN
    CREATE POLICY "chapters_admin_insert"
      ON public.chapters FOR INSERT
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'chapters' AND policyname = 'chapters_admin_update') THEN
    CREATE POLICY "chapters_admin_update"
      ON public.chapters FOR UPDATE
      USING (private.is_admin())
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'chapters' AND policyname = 'chapters_admin_delete') THEN
    CREATE POLICY "chapters_admin_delete"
      ON public.chapters FOR DELETE
      USING (private.is_admin());
  END IF;

  -- SYNOPSES
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'synopses' AND policyname = 'synopses_public_select_published') THEN
    CREATE POLICY "synopses_public_select_published"
      ON public.synopses FOR SELECT
      USING (
        private.is_admin()
        OR EXISTS (
          SELECT 1 FROM public.chapters c
          WHERE c.id = chapter_id AND c.is_published = TRUE
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'synopses' AND policyname = 'synopses_admin_insert') THEN
    CREATE POLICY "synopses_admin_insert"
      ON public.synopses FOR INSERT
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'synopses' AND policyname = 'synopses_admin_update') THEN
    CREATE POLICY "synopses_admin_update"
      ON public.synopses FOR UPDATE
      USING (private.is_admin())
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'synopses' AND policyname = 'synopses_admin_delete') THEN
    CREATE POLICY "synopses_admin_delete"
      ON public.synopses FOR DELETE
      USING (private.is_admin());
  END IF;

  -- MINDMAPS
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'mindmaps' AND policyname = 'mindmaps_public_select_published') THEN
    CREATE POLICY "mindmaps_public_select_published"
      ON public.mindmaps FOR SELECT
      USING (
        private.is_admin()
        OR EXISTS (
          SELECT 1 FROM public.chapters c
          WHERE c.id = chapter_id AND c.is_published = TRUE
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'mindmaps' AND policyname = 'mindmaps_admin_insert') THEN
    CREATE POLICY "mindmaps_admin_insert"
      ON public.mindmaps FOR INSERT
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'mindmaps' AND policyname = 'mindmaps_admin_update') THEN
    CREATE POLICY "mindmaps_admin_update"
      ON public.mindmaps FOR UPDATE
      USING (private.is_admin())
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'mindmaps' AND policyname = 'mindmaps_admin_delete') THEN
    CREATE POLICY "mindmaps_admin_delete"
      ON public.mindmaps FOR DELETE
      USING (private.is_admin());
  END IF;

  -- QUESTIONS
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_public_select_published') THEN
    CREATE POLICY "questions_public_select_published"
      ON public.questions FOR SELECT
      USING (
        private.is_admin()
        OR EXISTS (
          SELECT 1 FROM public.chapters c
          WHERE c.id = chapter_id AND c.is_published = TRUE
        )
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_admin_insert') THEN
    CREATE POLICY "questions_admin_insert"
      ON public.questions FOR INSERT
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_admin_update') THEN
    CREATE POLICY "questions_admin_update"
      ON public.questions FOR UPDATE
      USING (private.is_admin())
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_admin_delete') THEN
    CREATE POLICY "questions_admin_delete"
      ON public.questions FOR DELETE
      USING (private.is_admin());
  END IF;

  -- TEST ATTEMPTS
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'test_attempts' AND policyname = 'test_attempts_select_own_or_admin') THEN
    CREATE POLICY "test_attempts_select_own_or_admin"
      ON public.test_attempts FOR SELECT
      USING ((SELECT auth.uid()) = user_id OR private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'test_attempts' AND policyname = 'test_attempts_insert_own') THEN
    CREATE POLICY "test_attempts_insert_own"
      ON public.test_attempts FOR INSERT
      WITH CHECK ((SELECT auth.uid()) = user_id);
  END IF;
END
$$;

-- ----------------------------------------------------------------------------
-- 5. STORAGE BUCKETS & POLICIES
-- ----------------------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('mindmaps', 'mindmaps', FALSE),
  ('question-images', 'question-images', FALSE)
ON CONFLICT (id) DO NOTHING;

DO $$
BEGIN

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'admin_insert_mindmaps_and_question_images') THEN
    CREATE POLICY "admin_insert_mindmaps_and_question_images"
      ON storage.objects FOR INSERT
      WITH CHECK (bucket_id IN ('mindmaps', 'question-images') AND private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'admin_update_mindmaps_and_question_images') THEN
    CREATE POLICY "admin_update_mindmaps_and_question_images"
      ON storage.objects FOR UPDATE
      USING (bucket_id IN ('mindmaps', 'question-images') AND private.is_admin())
      WITH CHECK (bucket_id IN ('mindmaps', 'question-images') AND private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'admin_delete_mindmaps_and_question_images') THEN
    CREATE POLICY "admin_delete_mindmaps_and_question_images"
      ON storage.objects FOR DELETE
      USING (bucket_id IN ('mindmaps', 'question-images') AND private.is_admin());
  END IF;
END
$$;

-- ----------------------------------------------------------------------------
-- 6. USER LEARNING PROGRESS, BOOKMARKS & QUESTION REPORTS
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.chapter_progress (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'reading', 'revised', 'mastered')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS public.question_bookmarks (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'mistake')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, question_id)
);

CREATE TABLE IF NOT EXISTS public.question_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (reason IN ('wrong_answer', 'typo_or_formula', 'out_of_syllabus', 'diagram_missing', 'other')),
  details TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved', 'dismissed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_question_bookmarks_user_created
  ON public.question_bookmarks(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_question_reports_status_created
  ON public.question_reports(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_question_reports_question
  ON public.question_reports(question_id);


ALTER TABLE public.chapter_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_reports ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'chapter_progress' AND policyname = 'chapter_progress_own_all') THEN
    CREATE POLICY "chapter_progress_own_all"
      ON public.chapter_progress FOR ALL
      USING ((SELECT auth.uid()) = user_id)
      WITH CHECK ((SELECT auth.uid()) = user_id);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'question_bookmarks' AND policyname = 'question_bookmarks_own_all') THEN
    CREATE POLICY "question_bookmarks_own_all"
      ON public.question_bookmarks FOR ALL
      USING ((SELECT auth.uid()) = user_id)
      WITH CHECK ((SELECT auth.uid()) = user_id);
  END IF;


  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'question_reports' AND policyname = 'question_reports_select_own_or_admin') THEN
    CREATE POLICY "question_reports_select_own_or_admin"
      ON public.question_reports FOR SELECT
      USING ((SELECT auth.uid()) = user_id OR private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'question_reports' AND policyname = 'question_reports_admin_update') THEN
    CREATE POLICY "question_reports_admin_update"
      ON public.question_reports FOR UPDATE
      USING (private.is_admin())
      WITH CHECK (private.is_admin());
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'question_reports' AND policyname = 'question_reports_admin_delete') THEN
    CREATE POLICY "question_reports_admin_delete"
      ON public.question_reports FOR DELETE
      USING (private.is_admin());
  END IF;
END
$$;

-- ----------------------------------------------------------------------------
-- 7. SERVER-SIDE AGGREGATION RPCS (AVOID POSTGREST 1,000-ROW TRUNCATION)
-- ----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.get_chapters_with_counts(
  p_subject TEXT DEFAULT NULL,
  p_include_unpublished BOOLEAN DEFAULT FALSE
)
RETURNS TABLE (
  id UUID,
  subject TEXT,
  class_level INT,
  chapter_number INT,
  title TEXT,
  slug TEXT,
  is_published BOOLEAN,
  has_synopsis BOOLEAN,
  mindmap_count INT,
  question_count INT
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT
    c.id,
    c.subject,
    c.class_level,
    c.chapter_number,
    c.title,
    c.slug,
    c.is_published,
    EXISTS (SELECT 1 FROM public.synopses s WHERE s.chapter_id = c.id) AS has_synopsis,
    (SELECT COUNT(*)::INT FROM public.mindmaps m WHERE m.chapter_id = c.id) AS mindmap_count,
    (SELECT COUNT(*)::INT FROM public.questions q WHERE q.chapter_id = c.id) AS question_count
  FROM public.chapters c
  WHERE (p_include_unpublished OR c.is_published = TRUE)
    AND (p_subject IS NULL OR c.subject = p_subject)
  ORDER BY c.class_level ASC, c.chapter_number ASC;
$$;

CREATE OR REPLACE FUNCTION public.get_pyq_year_counts()
RETURNS TABLE (
  year INT,
  count INT
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT
    q.pyq_year AS year,
    COUNT(*)::INT AS count
  FROM public.questions q
  JOIN public.chapters c ON c.id = q.chapter_id
  WHERE q.pyq_year IS NOT NULL
    AND (c.is_published = TRUE OR private.is_admin())
  GROUP BY q.pyq_year
  ORDER BY q.pyq_year DESC;
$$;

GRANT EXECUTE ON FUNCTION public.get_chapters_with_counts(TEXT, BOOLEAN) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_pyq_year_counts() TO anon, authenticated;

-- ----------------------------------------------------------------------------
-- 8. DAILY STUDY STREAK & ATTENDANCE TELEMETRY
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.study_activity (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL,
  sessions_count INT NOT NULL DEFAULT 1 CHECK (sessions_count >= 0),
  questions_practiced INT NOT NULL DEFAULT 0 CHECK (questions_practiced >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, activity_date)
);

CREATE INDEX IF NOT EXISTS idx_study_activity_user_date
  ON public.study_activity(user_id, activity_date DESC);


ALTER TABLE public.study_activity ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'study_activity' AND policyname = 'study_activity_own_all') THEN
    CREATE POLICY "study_activity_own_all"
      ON public.study_activity FOR ALL
      USING ((SELECT auth.uid()) = user_id)
      WITH CHECK ((SELECT auth.uid()) = user_id);
  END IF;
END
$$;

CREATE OR REPLACE FUNCTION public.record_daily_study_activity(
  p_date DATE DEFAULT CURRENT_DATE,
  p_questions INT DEFAULT 0
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.study_activity (user_id, activity_date, sessions_count, questions_practiced)
  VALUES (v_uid, COALESCE(p_date, CURRENT_DATE), 1, GREATEST(0, COALESCE(p_questions, 0)))
  ON CONFLICT (user_id, activity_date)
  DO UPDATE SET
    sessions_count = public.study_activity.sessions_count + 1,
    questions_practiced = public.study_activity.questions_practiced + GREATEST(0, COALESCE(p_questions, 0));
END;
$$;

GRANT EXECUTE ON FUNCTION public.record_daily_study_activity(DATE, INT) TO authenticated;

-- Operator role changes use private.change_account_role(uuid, text).

-- Apply to an existing AIR database before deploying the updated frontend.
alter table public.synopses add column if not exists outline jsonb;

create or replace function public.get_study_catalog()
returns setof jsonb
language sql stable security invoker set search_path = ''
as $$
  select to_jsonb(c) || jsonb_build_object(
    'has_synopsis', s.chapter_id is not null,
    'lessons', coalesce(s.outline, '[]'::jsonb),
    'question_count', coalesce(q.total, 0),
    'mindmap_count', (select count(*) from public.mindmaps m where m.chapter_id = c.id),
    'years', coalesce(q.years, '{}'::jsonb),
    'paper_sections', coalesce(q.sections, '{}'::jsonb)
  )
  from public.chapters c
  left join public.synopses s on s.chapter_id = c.id
  left join lateral (
    select sum(num) as total,
      jsonb_object_agg(pyq_year::text,num) filter (where pyq_year is not null) as years,
      jsonb_object_agg(pyq_year::text,sections) filter (where pyq_year is not null) as sections
    from (select pyq_year, sum(n) as num, jsonb_object_agg(subject::text,n) as sections
          from (select pyq_year, subject, count(*) as n from public.questions
                where chapter_id = c.id group by pyq_year, subject) by_subject
          group by pyq_year) by_year
  ) q on true
  where c.is_published
  order by c.subject, c.class_level, c.chapter_number;
$$;
revoke all on function public.get_study_catalog() from public;
grant execute on function public.get_study_catalog() to anon, authenticated;

-- Replace inherited Supabase Data API grants with the application's access matrix.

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
