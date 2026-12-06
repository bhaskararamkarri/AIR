import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { pathToFileURL } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const require = createRequire(import.meta.url);
pdfjsLib.GlobalWorkerOptions.workerSrc = pathToFileURL(
  require.resolve('pdfjs-dist/legacy/build/pdf.worker.mjs')
).href;

const BUCKET = 'chapter-slides';
const MAX_SLIDE_BYTES = 25 * 1024 * 1024;
const MAX_JSON_BODY_BYTES = 16 * 1024;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLIDE_PATH_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$/;
const BYTE_RANGE_RE = /^bytes=(?:\d+-\d*|-\d+)$/i;
const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-

class HttpError extends Error {
  constructor(status, message, extraHeaders = {}) {
    super(message);
    this.status = status;
    this.extraHeaders = extraHeaders;
  }
}

function sendJson(res, status, body, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
  res.end(JSON.stringify(body));
}

function getSupabaseConfig({ requireServiceRole = false } = {}) {
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  if (!supabaseUrl || !supabaseAnonKey || (requireServiceRole && !serviceRoleKey)) {
    throw new HttpError(500, 'Supabase server environment variables are not configured.');
  }

  return { supabaseUrl, supabaseAnonKey, serviceRoleKey };
}

function createStatelessClient(supabaseUrl, key, bearerToken) {
  const headers = bearerToken ? { Authorization: `Bearer ${bearerToken}` } : undefined;
  return createClient(supabaseUrl, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: headers ? { headers } : undefined,
  });
}

function extractBearerToken(req) {
  const rawHeader = req.headers.authorization;
  if (typeof rawHeader !== 'string') return null;
  const match = rawHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() || null : null;
}

function encodeStoragePath(objectPath) {
  return objectPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function extractVersionFromPath(objectPath) {
  const slashIdx = objectPath.indexOf('/');
  if (slashIdx === -1) return null;
  return objectPath.slice(slashIdx + 1).replace(/\.pdf$/i, '').toLowerCase();
}

function sanitizeFilename(input) {
  if (typeof input !== 'string') return 'slides.pdf';
  const base = input.split(/[\\/]/).pop() || '';
  // Strip control characters before constructing response headers.
  // oxlint-disable-next-line no-control-regex
  const cleaned = base.replace(/[\x00-\x1f\x7f]/g, '').trim();
  if (!cleaned) return 'slides.pdf';
  return cleaned.slice(0, 255);
}

function formatContentDisposition(dispositionType, filename) {
  const asciiFallback = sanitizeFilename(filename)
    .replace(/["\\]/g, '')
    .replace(/[^\x20-\x7e]/g, '_')
    .trim() || 'slides.pdf';
  const utf8Encoded = encodeURIComponent(sanitizeFilename(filename))
    .replace(/['()*!]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  return `${dispositionType}; filename="${asciiFallback}"; filename*=UTF-8''${utf8Encoded}`;
}

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        throw new HttpError(400, 'Invalid JSON request body.');
      }
    }
  }

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
    total += buf.byteLength;
    if (total > MAX_JSON_BODY_BYTES) {
      throw new HttpError(413, 'Request body is too large.');
    }
    chunks.push(buf);
  }

  if (total === 0) {
    throw new HttpError(400, 'Request body is required.');
  }

  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new HttpError(400, 'JSON object body is required.');
    }
    return parsed;
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError(400, 'Invalid JSON request body.');
  }
}

async function authenticateAdmin(req, supabaseUrl, supabaseAnonKey, serviceClient) {
  const token = extractBearerToken(req);
  if (!token) {
    throw new HttpError(401, 'Missing Bearer authorization token.');
  }

  const authClient = createStatelessClient(supabaseUrl, supabaseAnonKey);
  const { data: userData, error: userError } = await authClient.auth.getUser(token);
  if (userError || !userData?.user?.id) {
    throw new HttpError(401, 'Invalid or expired authentication token.');
  }

  const { data: profile, error: profileError } = await serviceClient
    .from('profiles')
    .select('role')
    .eq('id', userData.user.id)
    .maybeSingle();

  if (profileError) {
    throw new HttpError(500, 'Failed to verify user role.');
  }

  if (profile?.role !== 'admin') {
    throw new HttpError(403, 'Admin privileges are required.');
  }

  return userData.user;
}

async function readStoragePdfBounded(supabaseUrl, serviceRoleKey, objectPath) {
  const storageUrl = `${supabaseUrl}/storage/v1/object/authenticated/${BUCKET}/${encodeStoragePath(objectPath)}`;
  const abortController = new AbortController();
  let response;
  try {
    response = await fetch(storageUrl, {
      method: 'GET',
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
      },
      signal: abortController.signal,
    });
  } catch {
    throw new HttpError(502, 'Failed to retrieve uploaded PDF from storage.');
  }

  if (response.status === 404) {
    throw new HttpError(404, 'Uploaded PDF object was not found in storage.');
  }
  if (!response.ok || !response.body) {
    throw new HttpError(502, 'Failed to read uploaded PDF from storage.');
  }

  const contentType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (contentType && contentType !== 'application/pdf') {
    abortController.abort();
    throw new HttpError(400, 'Uploaded object must have application/pdf content-type.');
  }

  const rawContentLength = response.headers.get('content-length');
  if (rawContentLength !== null) {
    const declaredLength = Number(rawContentLength);
    if (!Number.isFinite(declaredLength) || declaredLength <= 0) {
      abortController.abort();
      throw new HttpError(400, 'Uploaded PDF is empty or has invalid length.');
    }
    if (declaredLength > MAX_SLIDE_BYTES) {
      abortController.abort();
      throw new HttpError(413, 'Uploaded PDF exceeds the 25 MiB limit.');
    }
  }

  const reader = response.body.getReader();
  const chunks = [];
  let totalBytes = 0;
  let headerChecked = false;
  const headerProbe = new Uint8Array(PDF_MAGIC.length);
  let probeLen = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_SLIDE_BYTES) {
        await reader.cancel().catch(() => {});
        abortController.abort();
        throw new HttpError(413, 'Uploaded PDF exceeds the 25 MiB limit.');
      }

      if (!headerChecked) {
        const needed = Math.min(PDF_MAGIC.length - probeLen, value.byteLength);
        headerProbe.set(value.subarray(0, needed), probeLen);
        probeLen += needed;
        if (probeLen === PDF_MAGIC.length) {
          for (let i = 0; i < PDF_MAGIC.length; i += 1) {
            if (headerProbe[i] !== PDF_MAGIC[i]) {
              await reader.cancel().catch(() => {});
              abortController.abort();
              throw new HttpError(400, 'Uploaded file is not a valid PDF document.');
            }
          }
          headerChecked = true;
        }
      }

      chunks.push(value);
    }
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError(502, 'Error streaming PDF from storage.');
  }

  if (totalBytes === 0 || !headerChecked) {
    throw new HttpError(400, 'Uploaded file is empty or not a valid PDF document.');
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

async function verifyPdfPages(bytes) {
  let loadingTask = null;
  let pdfDoc = null;
  try {
    loadingTask = pdfjsLib.getDocument({
      data: bytes,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
      disableFontFace: true,
      verbosity: pdfjsLib.VerbosityLevel?.ERRORS ?? 0,
    });
    pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    if (!Number.isInteger(pageCount) || pageCount < 1) {
      throw new HttpError(422, 'PDF document contains no readable pages.');
    }
    return pageCount;
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError(422, 'Uploaded file could not be parsed as a valid PDF.');
  } finally {
    if (loadingTask && typeof loadingTask.destroy === 'function') {
      await loadingTask.destroy().catch(() => {});
    }
  }
}

async function handleGet(req, res) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig({ requireServiceRole: false });
  const requestUrl = new URL(req.url || '/', 'http://localhost');
  const rawChapterId = requestUrl.searchParams.get('chapterId');
  const rawVersion = requestUrl.searchParams.get('v') ?? requestUrl.searchParams.get('version');
  const wantsDownload = requestUrl.searchParams.get('download') === '1';

  if (!rawChapterId || !UUID_RE.test(rawChapterId)) {
    throw new HttpError(400, 'Valid chapterId UUID query parameter is required.');
  }
  const chapterId = rawChapterId.toLowerCase();

  let requestedVersion = null;
  if (rawVersion !== null) {
    const trimmed = rawVersion.trim();
    if (!trimmed || !UUID_RE.test(trimmed)) {
      throw new HttpError(400, 'Invalid version query parameter.');
    }
    requestedVersion = trimmed.toLowerCase();
  }

  const rangeHeader = req.headers.range;
  if (rangeHeader !== undefined) {
    if (typeof rangeHeader !== 'string' || !BYTE_RANGE_RE.test(rangeHeader.trim())) {
      throw new HttpError(416, 'Invalid byte range header.');
    }
  }

  const callerJwt = extractBearerToken(req);
  if (!callerJwt) throw new HttpError(401, 'Sign in to read chapter slides.');
  const rlsClient = createStatelessClient(supabaseUrl, supabaseAnonKey, callerJwt);

  const { data: slide, error: slideError } = await rlsClient
    .from('chapter_slides')
    .select('chapter_id, path, filename, allow_download')
    .eq('chapter_id', chapterId)
    .maybeSingle();

  if (slideError) {
    if (slideError.code === 'PGRST301' || slideError.message?.toLowerCase().includes('jwt')) {
      throw new HttpError(401, 'Invalid or expired authorization token.');
    }
    throw new HttpError(500, 'Failed to resolve chapter slide metadata.');
  }

  if (!slide || !SLIDE_PATH_RE.test(slide.path) || !slide.path.startsWith(`${chapterId}/`)) {
    throw new HttpError(404, 'Chapter slide not found.');
  }

  const activeVersion = extractVersionFromPath(slide.path);
  if (requestedVersion !== null && requestedVersion !== activeVersion) {
    throw new HttpError(404, 'Requested slide version does not match active slide.');
  }

  if (wantsDownload && !slide.allow_download) {
    throw new HttpError(403, 'Downloading this slide deck is disabled.');
  }

  const abortController = new AbortController();
  const onClose = () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  };
  res.on('close', onClose);

  try {
    const upstreamHeaders = {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${callerJwt}`,
    };
    if (rangeHeader) {
      upstreamHeaders.Range = rangeHeader.trim();
    }

    const upstreamUrl = `${supabaseUrl}/storage/v1/object/authenticated/${BUCKET}/${encodeStoragePath(slide.path)}`;
    const upstream = await fetch(upstreamUrl, {
      method: req.method === 'HEAD' ? 'HEAD' : 'GET',
      headers: upstreamHeaders,
      signal: abortController.signal,
    });

    if (upstream.status === 416) {
      const contentRange = upstream.headers.get('content-range');
      await upstream.body?.cancel().catch(() => {});
      throw new HttpError(
        416,
        'Requested byte range is not satisfiable.',
        contentRange ? { 'Content-Range': contentRange } : {}
      );
    }

    if (upstream.status === 401 || upstream.status === 403) {
      await upstream.body?.cancel().catch(() => {});
      throw new HttpError(404, 'Chapter slide not found.');
    }

    if (upstream.status === 404) {
      await upstream.body?.cancel().catch(() => {});
      throw new HttpError(404, 'Chapter slide file not found in storage.');
    }

    if (upstream.status !== 200 && upstream.status !== 206) {
      await upstream.body?.cancel().catch(() => {});
      throw new HttpError(502, 'Failed to fetch slide PDF from storage.');
    }

    const upstreamType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (upstreamType !== 'application/pdf') {
      await upstream.body?.cancel().catch(() => {});
      throw new HttpError(502, 'Storage returned an unexpected content-type.');
    }

    res.statusCode = upstream.status;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
    res.setHeader('Vary', 'Authorization, Range');
    res.setHeader(
      'Cache-Control',
      requestedVersion ? 'private, max-age=3600' : 'private, no-store'
    );
    res.setHeader(
      'Content-Disposition',
      formatContentDisposition(wantsDownload ? 'attachment' : 'inline', slide.filename)
    );

    const contentLength = upstream.headers.get('content-length');
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }

    const contentRange = upstream.headers.get('content-range');
    if (upstream.status === 206 && contentRange) {
      res.setHeader('Content-Range', contentRange);
    }

    if (req.method === 'HEAD' || !upstream.body) {
      await upstream.body?.cancel().catch(() => {});
      res.end();
      return;
    }

    await pipeline(Readable.fromWeb(upstream.body), res);
  } catch (err) {
    if (err?.name === 'AbortError' || err?.code === 'ERR_STREAM_PREMATURE_CLOSE') {
      return;
    }
    if (err instanceof HttpError) throw err;
    throw new HttpError(502, 'Failed while streaming slide PDF.');
  } finally {
    res.off('close', onClose);
  }
}

async function handlePost(req, res) {
  const { supabaseUrl, supabaseAnonKey, serviceRoleKey } = getSupabaseConfig({ requireServiceRole: true });
  const serviceClient = createStatelessClient(supabaseUrl, serviceRoleKey);
  await authenticateAdmin(req, supabaseUrl, supabaseAnonKey, serviceClient);

  const body = await readJsonBody(req);
  const rawChapterId = body.chapterId;
  const rawPath = body.path;
  const rawExpectedPath = body.expectedPath;
  const rawAllowDownload = body.allowDownload;

  if (typeof rawChapterId !== 'string' || !UUID_RE.test(rawChapterId)) {
    throw new HttpError(400, 'Valid chapterId UUID is required.');
  }
  const chapterId = rawChapterId.toLowerCase();

  if (typeof rawPath !== 'string' || !SLIDE_PATH_RE.test(rawPath) || !rawPath.startsWith(`${chapterId}/`)) {
    throw new HttpError(400, 'Invalid slide storage path.');
  }
  const staged = 'staging/' + rawPath;
  const path = chapterId + '/' + randomUUID() + '.pdf';

  if (rawExpectedPath !== null && typeof rawExpectedPath !== 'string') {
    throw new HttpError(400, 'expectedPath must be a string or null.');
  }
  if (typeof rawExpectedPath === 'string') {
    if (!SLIDE_PATH_RE.test(rawExpectedPath) || !rawExpectedPath.startsWith(`${chapterId}/`)) {
      throw new HttpError(400, 'Invalid expectedPath.');
    }
    if (rawExpectedPath === path) {
      throw new HttpError(400, 'New slide path must differ from expectedPath.');
    }
  }
  const expectedPath = rawExpectedPath;

  if (rawAllowDownload !== undefined && typeof rawAllowDownload !== 'boolean') {
    throw new HttpError(400, 'allowDownload must be a boolean.');
  }
  const allowDownload = Boolean(rawAllowDownload);
  const filename = sanitizeFilename(body.filename);

  const { data: chapter, error: chapterError } = await serviceClient
    .from('chapters')
    .select('id')
    .eq('id', chapterId)
    .maybeSingle();

  if (chapterError) {
    throw new HttpError(500, 'Failed to verify target chapter.');
  }
  if (!chapter) {
    await serviceClient.storage.from(BUCKET).remove([staged]);
    throw new HttpError(404, 'Target chapter not found.');
  }

  const { data: existingRows, error: existingError } = await serviceClient
    .from('chapter_slides')
    .select('chapter_id, path')
    .or(`chapter_id.eq.${chapterId},path.eq.${path}`);

  if (existingError) {
    throw new HttpError(500, 'Failed to check existing chapter slide state.');
  }

  if ((existingRows || []).some((row) => row.path === path)) {
    throw new HttpError(409, 'Slide path is already attached.');
  }

  const currentRow = (existingRows || []).find((row) => row.chapter_id === chapterId) || null;
  const currentPath = currentRow?.path ?? null;
  if (currentPath !== expectedPath) {
    await serviceClient.storage.from(BUCKET).remove([staged]);
    throw new HttpError(409, 'Chapter slide was modified concurrently; refresh and retry.');
  }

  let copied = false;
  try {
    const bytes = await readStoragePdfBounded(supabaseUrl, serviceRoleKey, staged);
    const sizeBytes = bytes.byteLength;
    const pageCount = await verifyPdfPages(bytes);

    // Only the server creates final object names. Competing publications own distinct files.
    const { error: copyError } = await serviceClient.storage.from(BUCKET).copy(staged, path);
    if (copyError) throw new HttpError(502, 'Could not store the verified PDF.');
    copied = true;

    const record = {
      path,
      filename,
      size_bytes: sizeBytes,
      page_count: pageCount,
      allow_download: allowDownload,
      updated_at: new Date().toISOString(),
    };

    let savedRow = null;
    if (expectedPath === null) {
      const { data, error } = await serviceClient
        .from('chapter_slides')
        .insert({ chapter_id: chapterId, ...record })
        .select('chapter_id, path, filename, size_bytes, page_count, updated_at, allow_download')
        .single();

      if (error) {
        if (error.code === '23505') {
          throw new HttpError(409, 'Chapter slide was modified concurrently; refresh and retry.');
        }
        throw new HttpError(500, 'Failed to save chapter slide metadata.');
      }
      savedRow = data;
    } else {
      const { data, error } = await serviceClient
        .from('chapter_slides')
        .update(record)
        .eq('chapter_id', chapterId)
        .eq('path', expectedPath)
        .select('chapter_id, path, filename, size_bytes, page_count, updated_at, allow_download')
        .maybeSingle();

      if (error) {
        if (error.code === '23505') {
          throw new HttpError(409, 'Chapter slide was modified concurrently; refresh and retry.');
        }
        throw new HttpError(500, 'Failed to update chapter slide metadata.');
      }
      if (!data) {
        throw new HttpError(409, 'Chapter slide was modified concurrently; refresh and retry.');
      }
      savedRow = data;
    }

    if (expectedPath !== null) {
      await serviceClient.storage.from(BUCKET).remove([expectedPath]).catch(() => {});
    }

    await serviceClient.storage.from(BUCKET).remove([staged]);
    sendJson(res, 200, { slide: savedRow });
  } catch (err) {
    if (copied) {
      // This request alone owns this final path. Retain it if a commit was acknowledged late.
      const { data, error } = await serviceClient.from('chapter_slides')
        .select('path').eq('path', path).maybeSingle();
      if (!error && !data) await serviceClient.storage.from(BUCKET).remove([path]);
    }
    await serviceClient.storage.from(BUCKET).remove([staged]);
    throw err;
  }
}

async function handleDelete(req, res) {
  const { supabaseUrl, supabaseAnonKey, serviceRoleKey } = getSupabaseConfig({ requireServiceRole: true });
  const serviceClient = createStatelessClient(supabaseUrl, serviceRoleKey);
  await authenticateAdmin(req, supabaseUrl, supabaseAnonKey, serviceClient);

  const body = await readJsonBody(req);
  const rawChapterId = body.chapterId;
  const rawExpectedPath = body.expectedPath;

  if (typeof rawChapterId !== 'string' || !UUID_RE.test(rawChapterId)) {
    throw new HttpError(400, 'Valid chapterId UUID is required.');
  }
  const chapterId = rawChapterId.toLowerCase();

  if (
    typeof rawExpectedPath !== 'string' ||
    !SLIDE_PATH_RE.test(rawExpectedPath) ||
    !rawExpectedPath.startsWith(`${chapterId}/`)
  ) {
    throw new HttpError(400, 'Valid expectedPath is required.');
  }
  const expectedPath = rawExpectedPath;

  const { data: deleted, error: deleteError } = await serviceClient
    .from('chapter_slides')
    .delete()
    .eq('chapter_id', chapterId)
    .eq('path', expectedPath)
    .select('chapter_id, path')
    .maybeSingle();

  if (deleteError) {
    throw new HttpError(500, 'Failed to delete chapter slide.');
  }

  if (!deleted) {
    const { data: current } = await serviceClient
      .from('chapter_slides')
      .select('path')
      .eq('chapter_id', chapterId)
      .maybeSingle();

    if (current) {
      throw new HttpError(409, 'Chapter slide was modified concurrently; refresh and retry.');
    }
    throw new HttpError(404, 'Chapter slide not found.');
  }

  await serviceClient.storage.from(BUCKET).remove([deleted.path]).catch(() => {});

  sendJson(res, 200, {
    deleted: true,
    chapter_id: deleted.chapter_id,
    path: deleted.path,
  });
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET' || req.method === 'HEAD') {
      await handleGet(req, res);
      return;
    }
    if (req.method === 'POST') {
      await handlePost(req, res);
      return;
    }
    if (req.method === 'DELETE') {
      await handleDelete(req, res);
      return;
    }
    sendJson(res, 405, { error: 'Method not allowed.' }, { Allow: 'GET, HEAD, POST, DELETE' });
  } catch (err) {
    if (res.headersSent) {
      if (!res.writableEnded) res.end();
      return;
    }
    if (err instanceof HttpError) {
      sendJson(res, err.status, { error: err.message }, err.extraHeaders);
      return;
    }
    sendJson(res, 500, { error: 'Internal server error.' });
  }
}
