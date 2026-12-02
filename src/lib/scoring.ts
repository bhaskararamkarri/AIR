import type {
  PaletteStatus,
  Question,
  Subject,
  TestAttemptResponse,
  TestResponseMap,
} from '../types/database';

export type NeetSection = 'physics' | 'chemistry' | 'biology';

export interface SectionStats {
  section: NeetSection;
  label: string;
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracy: number;
}

export interface SubjectStats {
  subject: Subject;
  label: string;
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracy: number;
}

export interface TestScoreSummary {
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  negativeMarksLost: number;
  accuracy: number;
  sections: SectionStats[];
  subjectStats: SubjectStats[];
}

export function subjectToNeetSection(subject: Subject): NeetSection {
  if (subject === 'physics') return 'physics';
  if (subject === 'chemistry') return 'chemistry';
  return 'biology';
}

export function computePaletteStatus(response?: TestAttemptResponse): PaletteStatus {
  if (!response || !response.visited) return 'not_visited';
  const hasSelection =
    response.selected_index !== null && response.selected_index !== undefined;

  if (hasSelection && response.marked_for_review) return 'answered_marked';
  if (response.marked_for_review) return 'marked';
  if (hasSelection) return 'answered';
  return 'not_answered';
}

export function scoreTestAttempt(
  questions: Question[],
  responses: TestResponseMap,
): TestScoreSummary {
  let correctCount = 0;
  let wrongCount = 0;
  let unattemptedCount = 0;

  const sectionBuckets: Record<
    NeetSection,
    { label: string; total: number; correct: number; wrong: number; unattempted: number }
  > = {
    physics: { label: 'Physics', total: 0, correct: 0, wrong: 0, unattempted: 0 },
    chemistry: { label: 'Chemistry', total: 0, correct: 0, wrong: 0, unattempted: 0 },
    biology: { label: 'Biology', total: 0, correct: 0, wrong: 0, unattempted: 0 },
  };

  const subjectBuckets: Record<
    Subject,
    { label: string; total: number; correct: number; wrong: number; unattempted: number }
  > = {
    physics: { label: 'Physics', total: 0, correct: 0, wrong: 0, unattempted: 0 },
    chemistry: { label: 'Chemistry', total: 0, correct: 0, wrong: 0, unattempted: 0 },
    botany: { label: 'Botany', total: 0, correct: 0, wrong: 0, unattempted: 0 },
    zoology: { label: 'Zoology', total: 0, correct: 0, wrong: 0, unattempted: 0 },
  };

  for (const q of questions) {
    const sec = subjectToNeetSection(q.subject);
    sectionBuckets[sec].total += 1;
    subjectBuckets[q.subject].total += 1;

    const resp = responses[q.id];
    const selected = resp?.selected_index;

    if (selected === null || selected === undefined) {
      unattemptedCount += 1;
      sectionBuckets[sec].unattempted += 1;
      subjectBuckets[q.subject].unattempted += 1;
    } else if (selected === q.correct_index) {
      correctCount += 1;
      sectionBuckets[sec].correct += 1;
      subjectBuckets[q.subject].correct += 1;
    } else {
      wrongCount += 1;
      sectionBuckets[sec].wrong += 1;
      subjectBuckets[q.subject].wrong += 1;
    }
  }

  const score = correctCount * 4 - wrongCount;
  const maxScore = questions.length * 4;
  const attempted = correctCount + wrongCount;
  const accuracy = attempted > 0 ? Number(((correctCount / attempted) * 100).toFixed(2)) : 0;

  const sections: SectionStats[] = (['physics', 'chemistry', 'biology'] as NeetSection[])
    .filter((key) => sectionBuckets[key].total > 0)
    .map((key) => {
      const b = sectionBuckets[key];
      const secAttempted = b.correct + b.wrong;
      return {
        section: key,
        label: b.label,
        total: b.total,
        correct: b.correct,
        wrong: b.wrong,
        unattempted: b.unattempted,
        score: b.correct * 4 - b.wrong,
        maxScore: b.total * 4,
        accuracy:
          secAttempted > 0 ? Number(((b.correct / secAttempted) * 100).toFixed(2)) : 0,
      };
    });

  const subjectStats: SubjectStats[] = (['physics', 'chemistry', 'botany', 'zoology'] as Subject[])
    .filter((key) => subjectBuckets[key].total > 0)
    .map((key) => {
      const b = subjectBuckets[key];
      const subAttempted = b.correct + b.wrong;
      return {
        subject: key,
        label: b.label,
        total: b.total,
        correct: b.correct,
        wrong: b.wrong,
        unattempted: b.unattempted,
        score: b.correct * 4 - b.wrong,
        maxScore: b.total * 4,
        accuracy:
          subAttempted > 0 ? Number(((b.correct / subAttempted) * 100).toFixed(2)) : 0,
      };
    });

  return {
    score,
    maxScore,
    correctCount,
    wrongCount,
    unattemptedCount,
    negativeMarksLost: wrongCount,
    accuracy,
    sections,
    subjectStats,
  };
}

export function filterReviewQuestions(
  questions: Question[],
  responses: TestResponseMap,
  filter: 'wrong_unattempted' | 'all',
): Question[] {
  if (filter === 'all') return questions;
  return questions.filter((q) => {
    const selected = responses[q.id]?.selected_index;
    return selected === null || selected === undefined || selected !== q.correct_index;
  });
}

export function formatDuration(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  return `${pad(mins)}:${pad(secs)}`;
}
