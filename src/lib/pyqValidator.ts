import type { Difficulty, Subject } from '../types/database';

export interface ValidatedQuestionItem {
  subject: Subject;
  pyq_year: number | null;
  question_text: string;
  image_url: string | null;
  options: [string, string, string, string];
  correct_index: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
}

export interface ValidationErrorItem {
  row: number;
  field: string;
  message: string;
}

export interface BulkValidationResult {
  ok: boolean;
  items: ValidatedQuestionItem[];
  errors: ValidationErrorItem[];
  parseError?: string;
}

const VALID_SUBJECTS: readonly Subject[] = ['physics', 'chemistry', 'botany', 'zoology'];
const VALID_DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard'];

export function validateBulkPyqJson(rawJson: string): BulkValidationResult {
  const trimmed = rawJson.trim();
  if (!trimmed) {
    return {
      ok: false,
      items: [],
      errors: [],
      parseError: 'Paste a JSON array of questions to validate.',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    return {
      ok: false,
      items: [],
      errors: [],
      parseError: err instanceof Error ? err.message : 'Invalid JSON syntax.',
    };
  }

  if (!Array.isArray(parsed)) {
    return {
      ok: false,
      items: [],
      errors: [],
      parseError: 'Root JSON value must be an array ([ ... ]).',
    };
  }

  if (parsed.length === 0) {
    return {
      ok: false,
      items: [],
      errors: [],
      parseError: 'JSON array is empty. Include at least 1 question.',
    };
  }

  const items: ValidatedQuestionItem[] = [];
  const errors: ValidationErrorItem[] = [];

  parsed.forEach((rawRow, index) => {
    const rowNum = index + 1;
    if (typeof rawRow !== 'object' || rawRow === null || Array.isArray(rawRow)) {
      errors.push({ row: rowNum, field: 'row', message: 'Each entry must be a JSON object.' });
      return;
    }

    const row = rawRow as Record<string, unknown>;
    let rowValid = true;

    const subject = typeof row.subject === 'string' ? row.subject.toLowerCase().trim() : '';
    if (!VALID_SUBJECTS.includes(subject as Subject)) {
      errors.push({
        row: rowNum,
        field: 'subject',
        message: 'Must be one of: physics, chemistry, botany, zoology.',
      });
      rowValid = false;
    }

    const questionText = typeof row.question_text === 'string' ? row.question_text.trim() : '';
    if (!questionText) {
      errors.push({
        row: rowNum,
        field: 'question_text',
        message: 'question_text must be a non-empty string.',
      });
      rowValid = false;
    }

    let optionsTuple: [string, string, string, string] | null = null;
    if (!Array.isArray(row.options) || row.options.length !== 4) {
      errors.push({
        row: rowNum,
        field: 'options',
        message: 'options must be an array of exactly 4 strings.',
      });
      rowValid = false;
    } else {
      const cleaned = row.options.map((opt) => (typeof opt === 'string' ? opt.trim() : ''));
      if (cleaned.some((opt) => !opt)) {
        errors.push({
          row: rowNum,
          field: 'options',
          message: 'All 4 options must be non-empty strings.',
        });
        rowValid = false;
      } else {
        optionsTuple = [cleaned[0], cleaned[1], cleaned[2], cleaned[3]];
      }
    }

    const correctIndex = row.correct_index;
    if (
      typeof correctIndex !== 'number' ||
      !Number.isInteger(correctIndex) ||
      correctIndex < 0 ||
      correctIndex > 3
    ) {
      errors.push({
        row: rowNum,
        field: 'correct_index',
        message: 'correct_index must be an integer between 0 and 3 (0=A, 1=B, 2=C, 3=D).',
      });
      rowValid = false;
    }

    const explanation = typeof row.explanation === 'string' ? row.explanation.trim() : '';
    if (!explanation) {
      errors.push({
        row: rowNum,
        field: 'explanation',
        message: 'explanation must be a non-empty string.',
      });
      rowValid = false;
    }

    const rawDifficulty =
      row.difficulty === undefined
        ? 'medium'
        : typeof row.difficulty === 'string'
          ? row.difficulty.toLowerCase().trim()
          : '';
    if (!VALID_DIFFICULTIES.includes(rawDifficulty as Difficulty)) {
      errors.push({
        row: rowNum,
        field: 'difficulty',
        message: 'difficulty must be easy, medium, or hard.',
      });
      rowValid = false;
    }

    let pyqYear: number | null = null;
    if (row.pyq_year !== undefined && row.pyq_year !== null && row.pyq_year !== '') {
      if (
        typeof row.pyq_year !== 'number' ||
        !Number.isInteger(row.pyq_year) ||
        row.pyq_year < 1988 ||
        row.pyq_year > 2035
      ) {
        errors.push({
          row: rowNum,
          field: 'pyq_year',
          message: 'pyq_year must be null or an integer between 1988 and 2035.',
        });
        rowValid = false;
      } else {
        pyqYear = row.pyq_year;
      }
    }

    let imageUrl: string | null = null;
    if (row.image_url !== undefined && row.image_url !== null && row.image_url !== '') {
      if (typeof row.image_url !== 'string') {
        errors.push({
          row: rowNum,
          field: 'image_url',
          message: 'image_url must be a string or null.',
        });
        rowValid = false;
      } else {
        imageUrl = row.image_url.trim();
      }
    }

    if (rowValid && optionsTuple) {
      items.push({
        subject: subject as Subject,
        pyq_year: pyqYear,
        question_text: questionText,
        image_url: imageUrl,
        options: optionsTuple,
        correct_index: correctIndex as 0 | 1 | 2 | 3,
        explanation,
        difficulty: rawDifficulty as Difficulty,
      });
    }
  });

  return {
    ok: errors.length === 0 && items.length === parsed.length,
    items,
    errors,
  };
}
