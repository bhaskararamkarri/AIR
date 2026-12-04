// Run against the disposable air-rbac-stack after loading supabase/schema.sql.
// Supply its loopback API_URL and ANON_KEY from local Supabase status.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const url = new URL(process.env.API_URL);
assert.equal(url.origin, 'http://127.0.0.1:54321', 'Use the isolated local stack');
const client = () =>
  createClient(url.origin, process.env.ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
const sql = (input) =>
  execFileSync(
    'docker',
    [
      'exec',
      '-i',
      'supabase_db_air-rbac-stack',
      'psql',
      '-XqAt',
      '-U',
      'postgres',
      '-d',
      'postgres',
      '-v',
      'ON_ERROR_STOP=1',
    ],
    { input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] },
  ).trim();
const ok = (result) => {
  assert.equal(result.error, null, result.error?.message);
  return result.data;
};
const denied = (result) =>
  assert.ok(
    result.error || (Array.isArray(result.data) && !result.data.length),
    'Operation should be denied or affect zero rows',
  );
async function account() {
  const db = client();
  const credentials = { email: randomUUID() + '@example.test', password: randomUUID() };
  const { user } = ok(
    await db.auth.signUp({ ...credentials, options: { data: { role: 'admin' } } }),
  );
  assert.equal(
    ok(await db.from('profiles').select('role').eq('id', user.id).single()).role,
    'student',
  );
  await db.auth.signOut();
  assert.equal(ok(await db.auth.signInWithPassword(credentials)).user.id, user.id);
  return { db, id: user.id };
}

const guest = client();
const a = await account(),
  b = await account(),
  admin = await account();
const promote = (role) =>
  sql("select private.change_account_role('" + admin.id + "','" + role + "');");
promote('admin');
const chapterId = randomUUID(),
  questionId = randomUUID();
const chapter = {
  id: chapterId,
  title: 'Role test',
  slug: chapterId,
  subject: 'physics',
  class_level: 11,
  chapter_number: 1,
  is_published: false,
};
ok(await admin.db.from('chapters').insert(chapter));
denied(await a.db.from('chapters').update({ title: 'Student edit' }).eq('id', chapterId).select());
assert.equal(
  ok(await admin.db.from('chapters').select('title').eq('id', chapterId).single()).title,
  'Role test',
);
ok(
  await a.db
    .from('profiles')
    .update({ full_name: 'Test student', target_year: 2028 })
    .eq('id', a.id),
);
for (const actor of [a, admin]) {
  denied(await actor.db.from('profiles').update({ role: 'admin' }).eq('id', actor.id).select());
  denied(await actor.db.from('profiles').insert({ id: randomUUID(), role: 'student' }));
}
denied(await b.db.from('profiles').update({ full_name: 'Other' }).eq('id', a.id).select());
denied(await b.db.from('profiles').select().eq('id', a.id));
denied(await guest.from('profiles').select());
assert.equal(sql("select full_name from public.profiles where id='" + a.id + "'"), 'Test student');
const path = chapterId + '/diagram.png';
const bucket = (d) => d.storage.from('question-images');
ok(await bucket(admin.db).upload(path, new Uint8Array([1, 2, 3]), { contentType: 'image/png' }));
const question = {
  id: questionId,
  chapter_id: chapterId,
  subject: 'physics',
  question_text: 'Test?',
  options: ['A', 'B', 'C', 'D'],
  correct_index: 0,
  explanation: 'A',
  difficulty: 'easy',
  image_url: 'storage://question-images/' + path,
};
ok(await admin.db.from('questions').insert(question));
for (const user of [guest, a.db]) {
  denied(await user.from('chapters').select().eq('id', chapterId));
  denied(await user.from('questions').select().eq('id', questionId));
  assert.ok((await bucket(user).download(path)).error);
  const publicRead = await fetch(bucket(user).getPublicUrl(path).data.publicUrl);
  assert.ok(!publicRead.ok || !publicRead.headers.get('content-type')?.includes('image/png'));
}
ok(await bucket(admin.db).download(path));
ok(await admin.db.from('chapters').update({ is_published: true }).eq('id', chapterId));
assert.equal(ok(await guest.from('questions').select('id').eq('id', questionId)).length, 1);
ok(await bucket(guest).download(path));
ok(
  await admin.db
    .from('questions')
    .update({ image_url: bucket(guest).getPublicUrl(path).data.publicUrl })
    .eq('id', questionId),
);
ok(await bucket(guest).download(path));
assert.ok((await bucket(a.db).upload(chapterId + '/student.png', new Uint8Array([0]))).error);
assert.ok(ok(await guest.rpc('get_study_catalog')).some((row) => row.id === chapterId));
ok(await admin.db.from('chapters').update({ is_published: false }).eq('id', chapterId));
assert.ok((await bucket(guest).download(path)).error);

assert.ok(!ok(await guest.rpc('get_study_catalog')).some((row) => row.id === chapterId));
const attempt = {
  user_id: a.id,
  mode: 'chapter_drill',
  reference_id: chapterId,
  score: 4,
  max_score: 4,
  accuracy: 100,
  time_taken_sec: 10,
  responses: {},
};
const saved = ok(await a.db.from('test_attempts').insert(attempt).select('id').single());
denied(await b.db.from('test_attempts').select().eq('id', saved.id));
denied(await b.db.from('test_attempts').insert(attempt));
assert.equal(ok(await admin.db.from('test_attempts').select().eq('id', saved.id)).length, 1);
ok(
  await a.db
    .from('chapter_progress')
    .insert({ user_id: a.id, chapter_id: chapterId, status: 'mastered' }),
);
denied(await a.db.from('chapter_progress').update({ user_id: b.id }).eq('user_id', a.id).select());
for (const other of [admin.db, b.db])
  denied(await other.from('chapter_progress').select().eq('user_id', a.id));
ok(
  await a.db
    .from('question_bookmarks')
    .insert({ user_id: a.id, question_id: questionId, source: 'manual' }),
);
ok(await a.db.rpc('record_daily_study_activity', { p_questions: 3 }));
for (const table of ['question_bookmarks', 'study_activity']) {
  for (const other of [admin.db, b.db])
    denied(await other.from(table).select().eq('user_id', a.id));
  assert.ok(ok(await a.db.from(table).select().eq('user_id', a.id)).length > 0);
}
const report = { user_id: a.id, question_id: questionId, reason: 'other', details: 'Fixture' };
denied(await guest.from('question_reports').insert({ ...report, user_id: null }));
denied(await b.db.from('question_reports').insert(report));
const issue = ok(await a.db.from('question_reports').insert(report).select('id').single());
ok(await admin.db.from('question_reports').update({ status: 'resolved' }).eq('id', issue.id));
assert.equal(
  ok(await a.db.from('question_reports').select('status').eq('id', issue.id).single()).status,
  'resolved',
);

for (const command of [
  "update public.profiles set role=null where id='" + a.id + "'",
  "update public.profiles set role='teacher' where id='" + a.id + "'",
  "insert into public.profiles(id) values ('" + a.id + "')",
  "insert into public.profiles(id) values ('" + randomUUID() + "')",
  "select private.change_account_role('" + randomUUID() + "','admin')",
])
  assert.throws(() => sql(command));
assert.throws(() =>
  sql(
    "begin; alter table private.role_audit add constraint fixture_reject check (new_role <> 'admin') not valid; select private.change_account_role('" +
      a.id +
      "','admin'); commit;",
  ),
);
assert.equal(sql("select role from public.profiles where id='" + a.id + "'"), 'student');
assert.equal(sql("select count(*) from private.role_audit where target_id='" + a.id + "'"), '0');
const google = randomUUID();
sql(`insert into auth.users(id,raw_app_meta_data,raw_user_meta_data)
  values ('${google}','{"provider":"google","providers":["google"]}','{"name":"Google fixture","role":"admin"}')`);
assert.equal(sql("select role from public.profiles where id='" + google + "'"), 'student');
sql("delete from public.profiles where id='" + b.id + "'");
denied(await b.db.from('test_attempts').insert({ ...attempt, user_id: b.id }));
const migration = readFileSync(
  new URL('../supabase/migrations/20261203185415_air_login_roles.sql', import.meta.url),
  'utf8',
);
sql(migration);
sql(migration);
assert.equal(
  sql(
    'select count(*) from auth.users u left join public.profiles p on p.id=u.id where p.id is null',
  ),
  '0',
);
assert.equal(sql("select role from public.profiles where id='" + admin.id + "'"), 'admin');
assert.equal(sql("select count(*) from public.test_attempts where id='" + saved.id + "'"), '1');
assert.equal(
  sql(
    "select (select count(*) from public.profiles where role in ('student','admin')) = (select count(*) from auth.users)",
  ),
  't',
);
promote('student');
denied(
  await admin.db.from('chapters').update({ title: 'Revoked write' }).eq('id', chapterId).select(),
);
assert.equal(sql("select title from public.chapters where id='" + chapterId + "'"), 'Role test');
assert.equal(
  sql("select count(*) from private.role_audit where target_id='" + admin.id + "'"),
  '2',
);
console.log(
  'Passed local Auth signup and repeat login, Google identity provisioning, profile grants, ownership, publication, Storage, backfill and immediate role revocation.',
);
