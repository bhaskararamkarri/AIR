import { describe, expect, it } from 'vitest';
import {
  computeStreakMetrics,
  computeStudentPerformance,
  toLocalDateKey,
} from '../analytics';
import type { ChapterWithCounts, Question, TestAttempt } from '../../types/database';

describe('toLocalDateKey & computeStreakMetrics', () => {
  it('formats local calendar dates cleanly without UTC drift', () => {
    const dt = new Date(2026, 11, 2, 23, 30, 0);
    expect(toLocalDateKey(dt)).toBe('2026-12-02');
  });

  it('computes current streak, longest streak, 30-day window consistency, and 14-day grid', () => {
    const metrics = computeStreakMetrics(
      ['2026-11-20', '2026-11-21', '2026-11-22', '2026-11-23', '2026-11-30', '2026-12-01', '2026-12-02'],
      '2026-12-02',
    );

    expect(metrics.studiedToday).toBe(true);
    expect(metrics.currentStreak).toBe(3);
    expect(metrics.longestStreak).toBe(4);
    expect(metrics.activeDaysInWindow).toBe(7);
    expect(metrics.windowDays).toBe(13); // Nov 20 to Dec 2 inclusive = 13 days
    expect(metrics.consistencyPct).toBe(54); // 7 / 13 rounded
    expect(metrics.last14Days).toHaveLength(14);
    expect(metrics.last14Days[13]).toEqual({ date: '2026-12-02', active: true });
    expect(metrics.last14Days[10]).toEqual({ date: '2026-11-29', active: false });
  });

  it('preserves active streak through today if yesterday was studied and today is not yet logged', () => {
    const metrics = computeStreakMetrics(['2026-11-30', '2026-12-01'], '2026-12-02');
    expect(metrics.studiedToday).toBe(false);
    expect(metrics.currentStreak).toBe(2);
    expect(metrics.longestStreak).toBe(2);
  });

  it('resets current streak to 0 when neither today nor yesterday was studied', () => {
    const metrics = computeStreakMetrics(['2026-11-28', '2026-11-29'], '2026-12-02');
    expect(metrics.currentStreak).toBe(0);
    expect(metrics.longestStreak).toBe(2);
  });
});

describe('computeStudentPerformance', () => {
  const chapters: ChapterWithCounts[] = [
    {
      id: 'ch-phy-1',
      subject: 'physics',
      class_level: 11,
      chapter_number: 1,
      title: 'Units and Measurements',
      slug: 'units-and-measurements',
      is_published: true,
      has_synopsis: true,
      mindmap_count: 1,
      question_count: 10,
    },
    {
      id: 'ch-bot-1',
      subject: 'botany',
      class_level: 12,
      chapter_number: 9,
      title: 'Biotechnology',
      slug: 'biotechnology',
      is_published: true,
      has_synopsis: true,
      mindmap_count: 1,
      question_count: 10,
    },
  ];

  const questionsById = new Map<string, Question>([
    [
      'q1',
      {
        id: 'q1',
        chapter_id: 'ch-phy-1',
        subject: 'physics',
        pyq_year: 2025,
        question_text: 'Q1',
        image_url: null,
        options: ['A', 'B', 'C', 'D'],
        correct_index: 0,
        explanation: 'Exp',
        difficulty: 'easy',
      },
    ],
    [
      'q2',
      {
        id: 'q2',
        chapter_id: 'ch-phy-1',
        subject: 'physics',
        pyq_year: 2024,
        question_text: 'Q2',
        image_url: null,
        options: ['A', 'B', 'C', 'D'],
        correct_index: 1,
        explanation: 'Exp',
        difficulty: 'medium',
      },
    ],
    [
      'q3',
      {
        id: 'q3',
        chapter_id: 'ch-bot-1',
        subject: 'botany',
        pyq_year: 2025,
        question_text: 'Q3',
        image_url: null,
        options: ['A', 'B', 'C', 'D'],
        correct_index: 2,
        explanation: 'Exp',
        difficulty: 'easy',
      },
    ],
  ]);

  const attempts: TestAttempt[] = [
    {
      id: 'att-1',
      user_id: 'u1',
      mode: 'chapter_drill',
      reference_id: 'ch-phy-1',
      score: 3,
      max_score: 8,
      accuracy: 50,
      time_taken_sec: 120,
      responses: {
        q1: { selected_index: 0, marked_for_review: false, visited: true }, // right
        q2: { selected_index: 0, marked_for_review: false, visited: true }, // wrong
      },
      created_at: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 'att-2',
      user_id: 'u1',
      mode: 'full_pyq',
      reference_id: '2025',
      score: 8,
      max_score: 12,
      accuracy: 100,
      time_taken_sec: 300,
      responses: {
        q1: { selected_index: 0, marked_for_review: false, visited: true }, // right
        q3: { selected_index: 2, marked_for_review: false, visited: true }, // right
      },
      created_at: '2026-12-02T10:00:00.000Z',
    },
  ];

  it('aggregates chapter attempts, subject accuracy, mastery counts, and targeted improvements', () => {
    const summary = computeStudentPerformance({
      chapters,
      attempts,
      progressMap: { 'ch-bot-1': 'mastered', 'ch-phy-1': 'reading' },
      questionsById,
      bookmarkCount: 2,
      mistakeCount: 1,
    });

    expect(summary.totalAttempts).toBe(2);
    expect(summary.fullPaperCount).toBe(1);
    expect(summary.drillCount).toBe(1);
    expect(summary.bestFullScore).toBe(8);
    expect(summary.totalQuestionsAnswered).toBe(4);
    expect(summary.totalCorrect).toBe(3);
    expect(summary.totalWrong).toBe(1);
    expect(summary.overallAccuracy).toBe(75);
    expect(summary.masteryCounts.mastered).toBe(1);
    expect(summary.masteryCounts.reading).toBe(1);
    expect(summary.masteryCounts.completedCount).toBe(1);

    const phy = summary.subjectPerformance.find((s) => s.subject === 'physics')!;
    expect(phy.attempted).toBe(3); // q1 + q2 in drill, q1 in full paper
    expect(phy.correct).toBe(2);
    expect(phy.wrong).toBe(1);
    expect(phy.accuracy).toBe(66.7);

    const phyCh = summary.chapterAttemptSummaries.find((c) => c.chapterId === 'ch-phy-1')!;
    expect(phyCh.drillAttempts).toBe(1);
    expect(phyCh.questionsAttempted).toBe(3);
    expect(phyCh.wrongCount).toBe(1);

    const botCh = summary.chapterAttemptSummaries.find((c) => c.chapterId === 'ch-bot-1')!;
    expect(botCh.drillAttempts).toBe(0);
    expect(botCh.questionsAttempted).toBe(1);
    expect(botCh.accuracy).toBe(100);

    expect(summary.improvementGuide.length).toBeGreaterThanOrEqual(2);
    expect(summary.improvementGuide.some((tip) => tip.actionTo.includes('/subjects/physics'))).toBe(
      true,
    );
  });
});
