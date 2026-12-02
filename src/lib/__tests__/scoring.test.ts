import { describe, expect, it } from 'vitest';
import {
  computePaletteStatus,
  filterReviewQuestions,
  formatDuration,
  scoreTestAttempt,
} from '../scoring';
import type { Question, TestResponseMap } from '../../types/database';

const sampleQuestions: Question[] = [
  {
    id: 'q1',
    chapter_id: 'c1',
    subject: 'physics',
    pyq_year: 2023,
    question_text: 'Physics Q1',
    image_url: null,
    options: ['A', 'B', 'C', 'D'],
    correct_index: 0,
    explanation: 'Exp 1',
    difficulty: 'easy',
  },
  {
    id: 'q2',
    chapter_id: 'c1',
    subject: 'chemistry',
    pyq_year: 2023,
    question_text: 'Chemistry Q2',
    image_url: null,
    options: ['A', 'B', 'C', 'D'],
    correct_index: 1,
    explanation: 'Exp 2',
    difficulty: 'medium',
  },
  {
    id: 'q3',
    chapter_id: 'c1',
    subject: 'botany',
    pyq_year: 2023,
    question_text: 'Botany Q3',
    image_url: null,
    options: ['A', 'B', 'C', 'D'],
    correct_index: 2,
    explanation: 'Exp 3',
    difficulty: 'easy',
  },
  {
    id: 'q4',
    chapter_id: 'c1',
    subject: 'zoology',
    pyq_year: 2023,
    question_text: 'Zoology Q4',
    image_url: null,
    options: ['A', 'B', 'C', 'D'],
    correct_index: 3,
    explanation: 'Exp 4',
    difficulty: 'hard',
  },
];

describe('scoreTestAttempt', () => {
  it('computes +4/-1/0 marks, accuracy, negative marks lost, and merges botany+zoology into Biology', () => {
    const responses: TestResponseMap = {
      q1: { selected_index: 0, marked_for_review: false, visited: true }, // +4
      q2: { selected_index: 0, marked_for_review: false, visited: true }, // -1
      q3: { selected_index: 2, marked_for_review: true, visited: true }, // +4
      q4: { selected_index: null, marked_for_review: false, visited: true }, // 0
    };

    const result = scoreTestAttempt(sampleQuestions, responses);
    expect(result.score).toBe(7); // 4 - 1 + 4 + 0
    expect(result.maxScore).toBe(16);
    expect(result.correctCount).toBe(2);
    expect(result.wrongCount).toBe(1);
    expect(result.unattemptedCount).toBe(1);
    expect(result.negativeMarksLost).toBe(1);
    expect(result.accuracy).toBe(66.67);

    const bio = result.sections.find((s) => s.section === 'biology');
    expect(bio).toBeDefined();
    expect(bio?.total).toBe(2);
    expect(bio?.correct).toBe(1);
    expect(bio?.unattempted).toBe(1);
    expect(bio?.score).toBe(4);
  });

  it('returns 0 accuracy when no questions are attempted', () => {
    const result = scoreTestAttempt(sampleQuestions, {});
    expect(result.score).toBe(0);
    expect(result.accuracy).toBe(0);
    expect(result.unattemptedCount).toBe(4);
  });
});

describe('computePaletteStatus', () => {
  it('maps all 5 NTA CBT statuses accurately', () => {
    expect(computePaletteStatus(undefined)).toBe('not_visited');
    expect(
      computePaletteStatus({ selected_index: null, marked_for_review: false, visited: true }),
    ).toBe('not_answered');
    expect(
      computePaletteStatus({ selected_index: 1, marked_for_review: false, visited: true }),
    ).toBe('answered');
    expect(
      computePaletteStatus({ selected_index: null, marked_for_review: true, visited: true }),
    ).toBe('marked');
    expect(
      computePaletteStatus({ selected_index: 2, marked_for_review: true, visited: true }),
    ).toBe('answered_marked');
  });
});

describe('filterReviewQuestions & formatDuration', () => {
  it('filters to wrong and unattempted questions', () => {
    const responses: TestResponseMap = {
      q1: { selected_index: 0, marked_for_review: false, visited: true }, // correct
      q2: { selected_index: 3, marked_for_review: false, visited: true }, // wrong
      // q3 unattempted, q4 unattempted
    };
    const filtered = filterReviewQuestions(sampleQuestions, responses, 'wrong_unattempted');
    expect(filtered.map((q) => q.id)).toEqual(['q2', 'q3', 'q4']);
  });

  it('formats durations with hours when >= 3600s and mm:ss otherwise', () => {
    expect(formatDuration(10800)).toBe('03:00:00');
    expect(formatDuration(299)).toBe('04:59');
  });
});
