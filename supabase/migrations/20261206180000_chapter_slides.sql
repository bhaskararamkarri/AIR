-- Private storage bucket and metadata table for chapter slide PDF attachments

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'chapter-slides',
  'chapter-slides',
  false,
  26214400,
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE TABLE IF NOT EXISTS public.chapter_slides (
  chapter_id uuid PRIMARY KEY REFERENCES public.chapters(id) ON DELETE CASCADE,
  path text NOT NULL UNIQUE,
  filename text NOT NULL,
  size_bytes bigint NOT NULL,
  page_count integer NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  allow_download boolean NOT NULL DEFAULT false,
  CONSTRAINT chapter_slides_path_format_chk CHECK (
    path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$'
    AND split_part(path, '/', 1) = chapter_id::text
  ),
  CONSTRAINT chapter_slides_filename_chk CHECK (
    char_length(btrim(filename)) > 0 AND char_length(filename) <= 255
  ),
  CONSTRAINT chapter_slides_size_bytes_chk CHECK (
    size_bytes > 0 AND size_bytes <= 26214400
  ),
  CONSTRAINT chapter_slides_page_count_chk CHECK (
    page_count > 0
  )
);

ALTER TABLE public.chapter_slides ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.chapter_slides FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.chapter_slides TO authenticated;
GRANT ALL ON public.chapter_slides TO service_role;

DROP POLICY IF EXISTS "chapter_slides_select" ON public.chapter_slides;
CREATE POLICY "chapter_slides_select"
  ON public.chapter_slides
  FOR SELECT
  TO authenticated
  USING (
    private.is_admin()
    OR EXISTS (
      SELECT 1
      FROM public.chapters c
      WHERE c.id = chapter_slides.chapter_id
        AND c.is_published = true
    )
  );

DROP POLICY IF EXISTS "chapter_slides_storage_select" ON storage.objects;
CREATE POLICY "chapter_slides_storage_select"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'chapter-slides'
    AND (
      private.is_admin()
      OR EXISTS (
        SELECT 1
        FROM public.chapter_slides cs
        JOIN public.chapters c ON c.id = cs.chapter_id
        WHERE cs.path = storage.objects.name
          AND c.is_published = true
      )
    )
  );

DROP POLICY IF EXISTS "chapter_slides_storage_admin_insert" ON storage.objects;
CREATE POLICY "chapter_slides_storage_admin_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'chapter-slides'
    AND private.is_admin()
    AND storage.objects.name ~ '^staging/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$'
    AND EXISTS (
      SELECT 1
      FROM public.chapters c
      WHERE c.id::text = split_part(storage.objects.name, '/', 2)
    )
    AND COALESCE(metadata->>'mimetype', 'application/pdf') = 'application/pdf'
    AND (
      metadata->>'size' IS NULL
      OR (
        (metadata->>'size') ~ '^\d+$'
        AND (metadata->>'size')::bigint BETWEEN 1 AND 26214400
      )
    )
  );
