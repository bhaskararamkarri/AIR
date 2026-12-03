// Run with vite-node after applying the study catalog migration. Output is a
// repeatable SQL backfill guarded against concurrent edits, ready for review.
import { createHash } from 'node:crypto';
import { loadEnv } from 'vite';
import { createClient } from '@supabase/supabase-js';
import { readLessons, summarize } from '../src/lib/outline';

const env = loadEnv('production', process.cwd(), 'VITE_');
const db = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
  auth: { persistSession: false },
});
const literal = (s: string) => "'" + s.replaceAll("'", "''") + "'";
for (let offset = 0; ; offset += 100) {
  let query = db
    .from('synopses')
    .select('id,markdown_content,chapters!inner(slug,is_published)')
    .eq('chapters.is_published', true);
  const refresh = process.argv.includes('--refresh');
  if (!refresh) query = query.is('outline', null);
  const { data, error } = await query.order('id').range(offset, offset + 99);
  if (error) throw error;
  for (const row of data) {
    const chapter = Array.isArray(row.chapters) ? row.chapters[0] : row.chapters;
    const outline = summarize(readLessons(row.markdown_content, chapter.slug));
    const hash = createHash('md5').update(row.markdown_content).digest('hex');
    console.log(
      'update public.synopses set outline = ' +
        literal(JSON.stringify(outline)) +
        '::jsonb where id = ' +
        literal(row.id) +
        (refresh ? ' and ' : ' and outline is null and ') +
        'md5(markdown_content) = ' +
        literal(hash) +
        ';',
    );
  }
  if (data.length < 100) break;
}
