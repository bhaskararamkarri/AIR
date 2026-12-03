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
