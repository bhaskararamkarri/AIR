import { expect, it, vi } from 'vitest';
import { listTestAttempts, saveTestAttempt } from '../api';

const insert = vi.hoisted(() => vi.fn());
vi.mock('../supabase', () => ({
  isSupabaseConfigured: true,
  supabase: { from: () => ({ insert }) },
}));

it('keeps a failed account save out of guest history and retries with the same attempt ID', async () => {
  const attemptId = crypto.randomUUID();
  const result = vi.fn()
    .mockResolvedValueOnce({ error: { message: 'Offline' } })
    .mockResolvedValueOnce({ data: { id: attemptId }, error: null });
  insert.mockImplementation(() => ({ select: () => ({ single: result }) }));
  const input = {
    attemptId, userId: 'student-a', mode: 'chapter_drill' as const, referenceId: 'chapter',
    score: 4, maxScore: 4, accuracy: 100, timeTakenSec: 10, responses: {},
  };
  expect((await saveTestAttempt(input)).syncedToCloud).toBe(false);
  expect(await listTestAttempts(null)).toEqual([]);
  expect((await saveTestAttempt(input)).syncedToCloud).toBe(true);
  expect(insert.mock.calls.map(([row]) => row.id)).toEqual([attemptId, attemptId]);
  localStorage.setItem('neet_portal_guest_attempts_v1', JSON.stringify([
    { id: 'old-failed-sync', user_id: 'student-a' }, { id: 'practice', user_id: 'guest' },
  ]));
  expect((await listTestAttempts(null)).map(row => row.id)).toEqual(['practice']);
});
