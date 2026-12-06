import { supabase } from './supabase';

export interface ChapterSlide {
  chapter_id: string;
  path: string;
  filename: string;
  size_bytes: number;
  page_count: number;
  updated_at: string;
  allow_download: boolean;
}

const BUCKET = 'chapter-slides';
const API_ENDPOINT = '/api/chapter-slides';
const MAX_SLIDE_BYTES = 25 * 1024 * 1024;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLIDE_PATH_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.pdf$/i;

function normalizeChapterId(chapterId: string): string {
  if (!UUID_RE.test(chapterId)) {
    throw new Error('Invalid chapter ID.');
  }
  return chapterId.toLowerCase();
}

async function assertPdfFile(file: File): Promise<void> {
  if (!file || file.size <= 0) {
    throw new Error('Selected PDF file is empty.');
  }
  if (file.size > MAX_SLIDE_BYTES) {
    throw new Error('PDF file exceeds the 25 MiB maximum size limit.');
  }
  if (file.type && file.type !== 'application/pdf') {
    throw new Error('Only application/pdf files are supported.');
  }
  if (!file.type && !file.name.toLowerCase().endsWith('.pdf')) {
    throw new Error('Only PDF files are supported.');
  }

  const headerBytes = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  const expectedMagic = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
  if (
    headerBytes.byteLength < expectedMagic.length ||
    expectedMagic.some((byte, idx) => headerBytes[idx] !== byte)
  ) {
    throw new Error('Selected file does not have a valid PDF header.');
  }
}

async function getAccessToken(): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase client is unavailable in demo mode.');
  }
  const { data, error } = await supabase.auth.getSession();
  if (error || !data.session?.access_token) {
    throw new Error('You must be signed in as an admin to manage chapter slides.');
  }
  return data.session.access_token;
}

async function readErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = await response.json();
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error;
    }
  } catch {
    // Ignore non-JSON error responses.
  }
  return fallback;
}

export async function getChapterSlide(chapterId: string): Promise<ChapterSlide | null> {
  if (!supabase) {
    return null;
  }
  if (!UUID_RE.test(chapterId)) {
    return null;
  }

  const { data, error } = await supabase
    .from('chapter_slides')
    .select('chapter_id, path, filename, size_bytes, page_count, updated_at, allow_download')
    .eq('chapter_id', chapterId.toLowerCase())
    .maybeSingle();

  if (error) {
    throw error;
  }

  return (data as ChapterSlide | null) ?? null;
}

export async function listSlideChapterIds(): Promise<Set<string>> {
  if (!supabase) {
    return new Set<string>();
  }

  const { data, error } = await supabase
    .from('chapter_slides')
    .select('chapter_id');

  if (error) {
    throw error;
  }

  const ids = new Set<string>();
  for (const row of data ?? []) {
    if (row && typeof row.chapter_id === 'string') {
      ids.add(row.chapter_id);
    }
  }
  return ids;
}

export async function saveChapterSlide(
  chapterId: string,
  file: File,
  allowDownload: boolean,
  previousPath: string | null
): Promise<ChapterSlide> {
  if (!supabase) {
    throw new Error('Slide uploads are unavailable in demo mode.');
  }

  const normalizedChapterId = normalizeChapterId(chapterId);
  await assertPdfFile(file);

  if (previousPath !== null && !SLIDE_PATH_RE.test(previousPath)) {
    throw new Error('Invalid previous slide path.');
  }

  const accessToken = await getAccessToken();
  const objectPath = `${normalizedChapterId}/${crypto.randomUUID().toLowerCase()}.pdf`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload('staging/' + objectPath, file, {
      contentType: 'application/pdf',
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Failed to upload PDF to storage.');
  }

  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      chapterId: normalizedChapterId,
      path: objectPath,
      filename: file.name || 'slides.pdf',
      allowDownload: Boolean(allowDownload),
      expectedPath: previousPath,
    }),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, 'Failed to finalize chapter slide upload.'));
  }

  const payload = await response.json();
  return (payload.slide ?? payload) as ChapterSlide;
}

export async function deleteChapterSlide(
  chapterId: string,
  previousPath: string
): Promise<void> {
  if (!supabase) {
    throw new Error('Slide deletion is unavailable in demo mode.');
  }

  const normalizedChapterId = normalizeChapterId(chapterId);
  if (!SLIDE_PATH_RE.test(previousPath)) {
    throw new Error('Invalid slide path.');
  }

  const accessToken = await getAccessToken();
  const response = await fetch(API_ENDPOINT, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      chapterId: normalizedChapterId,
      expectedPath: previousPath,
    }),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, 'Failed to delete chapter slide.'));
  }
}

export function slidePdfUrl(chapterId: string, path: string): string {
  const normalizedChapterId = normalizeChapterId(chapterId);
  const match = path.match(SLIDE_PATH_RE);
  const params = new URLSearchParams({
    chapterId: normalizedChapterId,
  });
  if (match) {
    params.set('v', match[1].toLowerCase());
  }
  return `${API_ENDPOINT}?${params.toString()}`;
}
