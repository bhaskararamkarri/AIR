import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { test } from 'node:test';
import handler from '../api/chapter-slides.mjs';

// Exercise the real HTTP handler and PDF parser against an isolated Storage/Auth fixture.
test('chapter slide publication, access, replacement and removal', async (t) => {
  const chapter = randomUUID();
  const objects = new Map();
  let attachment = null;
  const contents = ['<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>',
    ...Array(2).fill('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 640 360] /Resources << >> >>')];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const [i, content] of contents.entries()) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${content}\nendobj\n`;
  }
  const xref = pdf.length;
  pdf += 'xref\n0 5\n0000000000 65535 f \n' + offsets.slice(1).map(n =>
    String(n).padStart(10, '0') + ' 00000 n \n').join('') +
    'trailer\n<< /Root 1 0 R /Size 5 >>\nstartxref\n' + xref + '\n%%EOF';

  async function listen(callback) {
    const server = createServer(callback);
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    t.after(() => { server.closeAllConnections(); server.close(); });
    return 'http://127.0.0.1:' + server.address().port;
  }
  const fixture = await listen(async (req, res) => {
    const url = new URL(req.url, 'http://fixture');
    const json = (value, code = 200) => {
      res.writeHead(code, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(value));
    };
    const chunks = [];
    for await (const part of req) chunks.push(part);
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
    const resource = url.pathname;
    if (resource === '/auth/v1/user') return json({ id: req.headers.authorization.split(' ')[1] });
    if (resource.endsWith('/profiles')) return json([{ role: url.searchParams.get('id').slice(3) }]);
    if (resource.endsWith('/chapters')) return json([{ id: chapter }]);
    if (resource.endsWith('/chapter_slides')) {
      const expected = url.searchParams.get('path')?.slice(3);
      if (req.method === 'POST') { attachment = body; return json(body, 201); }
      if (req.method === 'PATCH' && attachment?.path === expected) {
        Object.assign(attachment, body); return json(attachment);
      }
      if (req.method === 'DELETE' && attachment?.path === expected) {
        const old = attachment; attachment = null; return json(old);
      }
      return json(req.method === 'GET' && attachment ? [attachment] : []);
    }
    if (resource.endsWith('/object/copy')) {
      objects.set(body.destinationKey, objects.get(body.sourceKey)); return json({});
    }
    if (req.method === 'DELETE') {
      for (const path of body.prefixes) objects.delete(path);
      return json([]);
    }
    const file = objects.get(resource.split('/chapter-slides/')[1]);
    if (!file) return json({}, 404);
    res.setHeader('Content-Type', 'application/pdf');
    if (file === 'oversize fixture') {
      res.writeHead(200, { 'Content-Length': 26 * 1024 * 1024 }); res.end(); return;
    }
    if (req.headers.range === 'bytes=0-4') {
      res.writeHead(206, { 'Content-Range': 'bytes 0-4/' + file.length }); res.end(file.slice(0, 5));
    } else res.end(file);
  });
  process.env.SUPABASE_URL = fixture;
  process.env.SUPABASE_ANON_KEY = 'local-test-anon';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'local-test-service';
  const endpoint = (await listen(handler)) + '/api/chapter-slides';
  const stage = (content) => {
    const path = chapter + '/' + randomUUID() + '.pdf';
    objects.set('staging/' + path, content);
    return path;
  };
  const mutate = (method, body, role = 'admin') => fetch(endpoint, {
    method, headers: { Authorization: 'Bearer ' + role, 'Content-Type': 'application/json' },
    body: JSON.stringify({ chapterId: chapter, filename: 'Lesson.pdf', ...body }),
  });
  const first = stage(pdf);
  assert.equal((await mutate('POST', { path: first, expectedPath: null }, 'student')).status, 403);
  assert.equal((await mutate('POST', { path: stage('invalid PDF'), expectedPath: null })).status, 400);
  assert.equal((await mutate('POST', { path: stage('oversize fixture'), expectedPath: null })).status, 413);
  assert.equal((await mutate('POST', { path: stage('%PDF-1.4 not a document'), expectedPath: null })).status, 422);
  const saved = await mutate('POST', { path: first, expectedPath: null });
  assert.equal(saved.status, 200, await saved.text());
  assert.equal(attachment.page_count, 2);
  assert.equal(attachment.size_bytes, pdf.length);
  const url = endpoint + '?chapterId=' + chapter;
  assert.equal((await fetch(url)).status, 401);
  const headers = { Authorization: 'Bearer student', Range: 'bytes=0-4' };
  const range = await fetch(url, { headers });
  assert.equal(range.status, 206);
  assert.equal(await range.text(), '%PDF-');
  assert.equal((await fetch(url + '&download=1', {headers})).status, 403);
  const old = attachment.path;
  assert.equal((await mutate('POST', {path: stage(pdf), expectedPath: old, allowDownload: true})).status, 200);
  assert.equal(objects.has(old), false);
  assert.equal((await fetch(url + '&download=1', {headers})).status, 206);
  assert.equal((await mutate('DELETE', {expectedPath: old})).status, 409);
  assert.equal((await mutate('DELETE', {expectedPath: attachment.path})).status, 200);
  assert.equal((await fetch(url, {headers})).status, 404);
});
