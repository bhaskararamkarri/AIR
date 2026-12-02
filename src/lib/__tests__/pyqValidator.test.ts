import { describe, expect, it } from 'vitest';
import { validateBulkPyqJson } from '../pyqValidator';

describe('validateBulkPyqJson', () => {
  it('validates a well-formed array of NEET PYQ objects', () => {
    const json = JSON.stringify([
      {
        subject: 'botany',
        pyq_year: 2023,
        question_text: 'Where does EcoRI cut DNA?',
        image_url: null,
        options: ['Between G and A', 'Between A and A', 'Between A and T', 'Between T and C'],
        correct_index: 0,
        explanation: 'EcoRI cuts between G and A.',
        difficulty: 'easy',
      },
    ]);

    const result = validateBulkPyqJson(json);
    expect(result.ok).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].correct_index).toBe(0);
  });

  it('flags invalid correct_index, wrong option count, and bad subject with row numbers', () => {
    const json = JSON.stringify([
      {
        subject: 'maths',
        question_text: '',
        options: ['Only one', 'Two'],
        correct_index: 4,
        explanation: '',
        difficulty: 'extreme',
      },
    ]);

    const result = validateBulkPyqJson(json);
    expect(result.ok).toBe(false);
    expect(result.items).toHaveLength(0);
    expect(result.errors.map((e) => e.field)).toEqual([
      'subject',
      'question_text',
      'options',
      'correct_index',
      'explanation',
      'difficulty',
    ]);
    expect(result.errors.every((e) => e.row === 1)).toBe(true);
  });

  it('reports parseError on malformed JSON', () => {
    const result = validateBulkPyqJson('{ not valid json');
    expect(result.ok).toBe(false);
    expect(result.parseError).toBeDefined();
  });
});
