import {
  SUBJECT_META,
  type ChapterProgressStatus,
  type ChapterWithCounts,
  type ClassLevel,
  type Question,
  type Subject,
  type TestAttempt,
} from '../types/database';

export interface StreakDay {
  date: string;
  active: boolean;
}

export interface StreakMetrics {
  currentStreak: number;
  longestStreak: number;
  activeDaysInWindow: number;
  windowDays: number;
  consistencyPct: number;
  studiedToday: boolean;
  last14Days: StreakDay[];
}

export interface SubjectPerformance {
  subject: Subject;
  label: string;
  attempted: number;
  correct: number;
  wrong: number;
  accuracy: number;
  masteredChapters: number;
  revisedChapters: number;
  completedChapters: number;
  totalChapters: number;
  completionPct: number;
}

export interface ChapterAttemptSummary {
  chapterId: string;
  title: string;
  slug: string;
  subject: Subject;
  classLevel: ClassLevel;
  chapterNumber: number;
  drillAttempts: number;
  questionsAttempted: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number;
  lastAttemptAt: string | null;
  masteryStatus: ChapterProgressStatus;
}

export interface ImprovementTip {
  id: string;
  priority: 'high' | 'medium' | 'good';
  title: string;
  detail: string;
  actionLabel: string;
  actionTo: string;
}

export interface StudentPerformanceSummary {
  totalAttempts: number;
  fullPaperCount: number;
  drillCount: number;
  bestFullScore: number | null;
  avgFullScore: number | null;
  overallAccuracy: number;
  totalQuestionsAnswered: number;
  totalCorrect: number;
  totalWrong: number;
  totalNegativeMarksLost: number;
  masteryCounts: {
    unread: number;
    reading: number;
    revised: number;
    mastered: number;
    completedCount: number;
    totalChapters: number;
    completionPct: number;
  };
  subjectPerformance: SubjectPerformance[];
  chapterAttemptSummaries: ChapterAttemptSummary[];
  improvementGuide: ImprovementTip[];
}

const SUBJECT_ORDER: readonly Subject[] = ['physics', 'chemistry', 'botany', 'zoology'];

export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateKeyUtcDayNumber(key: string): number | null {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!parts) return null;
  const ms = Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]));
  return Math.floor(ms / 86_400_000);
}

function dayNumberToDateKey(dayNum: number): string {
  return new Date(dayNum * 86_400_000).toISOString().slice(0, 10);
}

export function computeStreakMetrics(
  activityDates: string[],
  todayKey: string = toLocalDateKey(),
): StreakMetrics {
  const todayNum = parseDateKeyUtcDayNumber(todayKey) ?? Math.floor(Date.now() / 86_400_000);
  const validDayNums = Array.from(
    new Set(
      activityDates
        .map(parseDateKeyUtcDayNumber)
        .filter((n): n is number => n !== null && n <= todayNum),
    ),
  ).sort((a, b) => a - b);

  const daySet = new Set(validDayNums);
  const studiedToday = daySet.has(todayNum);

  let currentStreak = 0;
  let cursor = studiedToday ? todayNum : daySet.has(todayNum - 1) ? todayNum - 1 : -1;
  while (cursor >= 0 && daySet.has(cursor)) {
    currentStreak += 1;
    cursor -= 1;
  }

  let longestStreak = 0;
  let run = 0;
  let prev = -Infinity;
  for (const num of validDayNums) {
    if (num === prev + 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prev = num;
  }

  let windowDays = 1;
  let activeDaysInWindow = 0;
  if (validDayNums.length > 0) {
    const earliest = validDayNums[0];
    windowDays = Math.min(30, Math.max(1, todayNum - earliest + 1));
    const windowStart = todayNum - windowDays + 1;
    activeDaysInWindow = validDayNums.filter((n) => n >= windowStart && n <= todayNum).length;
  }
  const consistencyPct =
    validDayNums.length > 0 ? Math.round((activeDaysInWindow / windowDays) * 100) : 0;

  const last14Days: StreakDay[] = [];
  for (let offset = 13; offset >= 0; offset -= 1) {
    const num = todayNum - offset;
    last14Days.push({
      date: dayNumberToDateKey(num),
      active: daySet.has(num),
    });
  }

  return {
    currentStreak,
    longestStreak,
    activeDaysInWindow,
    windowDays,
    consistencyPct,
    studiedToday,
    last14Days,
  };
}

export function computeStudentPerformance(input: {
  chapters: ChapterWithCounts[];
  attempts: TestAttempt[];
  progressMap: Record<string, ChapterProgressStatus>;
  questionsById: Map<string, Question>;
  bookmarkCount: number;
  mistakeCount: number;
}): StudentPerformanceSummary {
  const { chapters, attempts, progressMap, questionsById, mistakeCount } = input;

  const subjectAcc: Record<Subject, { attempted: number; correct: number; wrong: number }> = {
    physics: { attempted: 0, correct: 0, wrong: 0 },
    chemistry: { attempted: 0, correct: 0, wrong: 0 },
    botany: { attempted: 0, correct: 0, wrong: 0 },
    zoology: { attempted: 0, correct: 0, wrong: 0 },
  };

  const chapterAcc = new Map<
    string,
    {
      drillAttempts: number;
      questionsAttempted: number;
      correctCount: number;
      wrongCount: number;
      lastAttemptAt: string | null;
    }
  >();

  for (const ch of chapters) {
    chapterAcc.set(ch.id, {
      drillAttempts: 0,
      questionsAttempted: 0,
      correctCount: 0,
      wrongCount: 0,
      lastAttemptAt: null,
    });
  }

  let totalQuestionsAnswered = 0;
  let totalCorrect = 0;
  let totalWrong = 0;

  for (const attempt of attempts) {
    if (attempt.mode === 'chapter_drill' && chapterAcc.has(attempt.reference_id)) {
      const chStats = chapterAcc.get(attempt.reference_id)!;
      chStats.drillAttempts += 1;
      if (!chStats.lastAttemptAt || attempt.created_at > chStats.lastAttemptAt) {
        chStats.lastAttemptAt = attempt.created_at;
      }
    }

    for (const [qid, resp] of Object.entries(attempt.responses ?? {})) {
      if (resp?.selected_index === null || resp?.selected_index === undefined) continue;
      const q = questionsById.get(qid);
      if (!q) continue;

      const isRight = resp.selected_index === q.correct_index;
      totalQuestionsAnswered += 1;
      subjectAcc[q.subject].attempted += 1;
      if (isRight) {
        totalCorrect += 1;
        subjectAcc[q.subject].correct += 1;
      } else {
        totalWrong += 1;
        subjectAcc[q.subject].wrong += 1;
      }

      const chStats = chapterAcc.get(q.chapter_id);
      if (chStats) {
        chStats.questionsAttempted += 1;
        if (isRight) chStats.correctCount += 1;
        else chStats.wrongCount += 1;
        if (!chStats.lastAttemptAt || attempt.created_at > chStats.lastAttemptAt) {
          chStats.lastAttemptAt = attempt.created_at;
        }
      }
    }
  }

  const fullPapers = attempts.filter((a) => a.mode === 'full_pyq');
  const drills = attempts.filter((a) => a.mode === 'chapter_drill');
  const bestFullScore =
    fullPapers.length > 0 ? Math.max(...fullPapers.map((a) => a.score)) : null;
  const avgFullScore =
    fullPapers.length > 0
      ? Math.round(fullPapers.reduce((s, a) => s + a.score, 0) / fullPapers.length)
      : null;

  const overallAccuracy =
    totalQuestionsAnswered > 0
      ? Number(((totalCorrect / totalQuestionsAnswered) * 100).toFixed(1))
      : attempts.length > 0
        ? Number(
            (attempts.reduce((s, a) => s + Number(a.accuracy || 0), 0) / attempts.length).toFixed(
              1,
            ),
          )
        : 0;

  let unread = 0;
  let reading = 0;
  let revised = 0;
  let mastered = 0;
  for (const ch of chapters) {
    const st = progressMap[ch.id] ?? 'unread';
    if (st === 'mastered') mastered += 1;
    else if (st === 'revised') revised += 1;
    else if (st === 'reading') reading += 1;
    else unread += 1;
  }
  const totalChapters = chapters.length;
  const completedCount = revised + mastered;
  const completionPct =
    totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const subjectPerformance: SubjectPerformance[] = SUBJECT_ORDER.map((subject) => {
    const subChapters = chapters.filter((c) => c.subject === subject);
    const s = subjectAcc[subject];
    const masteredSub = subChapters.filter((c) => progressMap[c.id] === 'mastered').length;
    const revisedSub = subChapters.filter((c) => progressMap[c.id] === 'revised').length;
    const completedSub = masteredSub + revisedSub;
    return {
      subject,
      label: SUBJECT_META[subject].label,
      attempted: s.attempted,
      correct: s.correct,
      wrong: s.wrong,
      accuracy: s.attempted > 0 ? Number(((s.correct / s.attempted) * 100).toFixed(1)) : 0,
      masteredChapters: masteredSub,
      revisedChapters: revisedSub,
      completedChapters: completedSub,
      totalChapters: subChapters.length,
      completionPct:
        subChapters.length > 0 ? Math.round((completedSub / subChapters.length) * 100) : 0,
    };
  });

  const chapterAttemptSummaries: ChapterAttemptSummary[] = chapters.map((ch) => {
    const stats = chapterAcc.get(ch.id)!;
    const acc =
      stats.questionsAttempted > 0
        ? Number(((stats.correctCount / stats.questionsAttempted) * 100).toFixed(1))
        : 0;
    return {
      chapterId: ch.id,
      title: ch.title,
      slug: ch.slug,
      subject: ch.subject,
      classLevel: ch.class_level,
      chapterNumber: ch.chapter_number,
      drillAttempts: stats.drillAttempts,
      questionsAttempted: stats.questionsAttempted,
      correctCount: stats.correctCount,
      wrongCount: stats.wrongCount,
      accuracy: acc,
      lastAttemptAt: stats.lastAttemptAt,
      masteryStatus: progressMap[ch.id] ?? 'unread',
    };
  });

  const improvementGuide: ImprovementTip[] = [];

  if (mistakeCount > 0) {
    improvementGuide.push({
      id: 'mistakes',
      priority: 'high',
      title: `Fix ${mistakeCount} missed question${mistakeCount === 1 ? '' : 's'}`,
      detail: 'Re-solving your wrong answers with NCERT explanations prevents repeat -1 penalties.',
      actionLabel: 'Drill mistakes',
      actionTo: '/test/chapter_drill/mistakes?instant=1',
    });
  }

  const attemptedSubjects = subjectPerformance.filter((s) => s.attempted > 0);
  if (attemptedSubjects.length > 0) {
    const weakest = [...attemptedSubjects].sort((a, b) => a.accuracy - b.accuracy)[0];
    if (weakest.accuracy < 80) {
      improvementGuide.push({
        id: `weak-${weakest.subject}`,
        priority: weakest.accuracy < 60 ? 'high' : 'medium',
        title: `Raise ${weakest.label} accuracy (${weakest.accuracy}%)`,
        detail: `You answered ${weakest.correct} right and ${weakest.wrong} wrong in ${weakest.label}. Revise trap lines and run a chapter drill.`,
        actionLabel: `Open ${weakest.label}`,
        actionTo: `/subjects/${weakest.subject}`,
      });
    }
  }

  const weakestChapter = chapterAttemptSummaries
    .filter((c) => c.wrongCount > 0)
    .sort((a, b) => b.wrongCount - a.wrongCount || a.accuracy - b.accuracy)[0];
  if (weakestChapter) {
    improvementGuide.push({
      id: `ch-${weakestChapter.chapterId}`,
      priority: 'medium',
      title: `Revise ${weakestChapter.title}`,
      detail: `${weakestChapter.wrongCount} wrong out of ${weakestChapter.questionsAttempted} solved (${weakestChapter.accuracy}% accuracy).`,
      actionLabel: 'Study chapter',
      actionTo: `/chapter/${weakestChapter.slug}`,
    });
  }

  if (totalQuestionsAnswered > 0 && totalWrong / totalQuestionsAnswered > 0.22) {
    improvementGuide.push({
      id: 'negative-marking',
      priority: 'high',
      title: `Cut -1 negative marks (${totalWrong} lost)`,
      detail: `${Math.round((totalWrong / totalQuestionsAnswered) * 100)}% of attempted answers were wrong. Skip uncertain 50-50 guesses on timed mocks.`,
      actionLabel: 'Practice timed drill',
      actionTo: '/tests',
    });
  }

  if (completedCount < totalChapters) {
    const nextUnread = chapters.find((c) => (progressMap[c.id] ?? 'unread') === 'unread');
    improvementGuide.push({
      id: 'syllabus-progress',
      priority: 'medium',
      title: `Complete remaining syllabus (${completedCount}/${totalChapters} done)`,
      detail: nextUnread
        ? `Mark chapters as Revised or Mastered after reading. Next up: ${nextUnread.title}.`
        : 'Mark chapters as Revised or Mastered as you finish each NCERT unit.',
      actionLabel: nextUnread ? 'Next chapter' : 'Browse syllabus',
      actionTo: nextUnread ? `/chapter/${nextUnread.slug}` : '/subjects/all',
    });
  }

  if (fullPapers.length === 0) {
    improvementGuide.push({
      id: 'first-full-mock',
      priority: 'good',
      title: 'Take a baseline 180-question full mock',
      detail: 'A 180-minute full paper calibrates your Physics, Chemistry, and Biology pacing.',
      actionLabel: 'Open mock papers',
      actionTo: '/tests',
    });
  }

  return {
    totalAttempts: attempts.length,
    fullPaperCount: fullPapers.length,
    drillCount: drills.length,
    bestFullScore,
    avgFullScore,
    overallAccuracy,
    totalQuestionsAnswered,
    totalCorrect,
    totalWrong,
    totalNegativeMarksLost: totalWrong,
    masteryCounts: {
      unread,
      reading,
      revised,
      mastered,
      completedCount,
      totalChapters,
      completionPct,
    },
    subjectPerformance,
    chapterAttemptSummaries,
    improvementGuide: improvementGuide.slice(0, 5),
  };
}
