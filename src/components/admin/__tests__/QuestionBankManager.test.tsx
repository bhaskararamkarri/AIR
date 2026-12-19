import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ChapterWithCounts, Question } from '../../../types/database';
import { QuestionBankManager } from '../QuestionBankManager';

const MOCK_RAW_MATH_QUESTION =
  'A particle starts from rest with acceleration $a = 2\\text{ m/s}^2$. Find **velocity** at $t = 3\\text{ s}$ and displacement $s = \\frac{1}{2}at^2$.';

const MOCK_PLAIN_QUESTION = 'Plane angle and solid angle have:';

const MOCK_RAW_HTML_QUESTION =
  'Energy relation <script>window.__xss=1</script><img src=x onerror=alert(1)> for $E = mc^2$.';

const fixtureQuestions: Question[] = [
  {
    id: 'q-math',
    chapter_id: 'ch-phy-1',
    subject: 'physics',
    pyq_year: 2024,
    question_text: MOCK_RAW_MATH_QUESTION,
    image_url: null,
    options: ['$6\\text{ m/s}$', '$3\\text{ m/s}$', '$9\\text{ m/s}$', '$12\\text{ m/s}$'],
    correct_index: 0,
    explanation: 'Use $v = u + at$.',
    difficulty: 'medium',
  },
  {
    id: 'q-plain',
    chapter_id: 'ch-phy-1',
    subject: 'physics',
    pyq_year: 2023,
    question_text: MOCK_PLAIN_QUESTION,
    image_url: null,
    options: ['Units only', 'Dimensions only', 'Both', 'Neither'],
    correct_index: 0,
    explanation: 'Both are dimensionless.',
    difficulty: 'easy',
  },
  {
    id: 'q-html',
    chapter_id: 'ch-phy-1',
    subject: 'physics',
    pyq_year: null,
    question_text: MOCK_RAW_HTML_QUESTION,
    image_url: null,
    options: ['A', 'B', 'C', 'D'],
    correct_index: 0,
    explanation: 'Standard.',
    difficulty: 'easy',
  },
];

const mockUpdateQuestion = vi.fn(async (_q: Question) => undefined);

vi.mock('../../../lib/api', () => ({
  listQuestionsForAdmin: vi.fn(async () => fixtureQuestions),
  listQuestionReports: vi.fn(async () => []),
  updateQuestion: (q: Question) => mockUpdateQuestion(q),
  deleteQuestion: vi.fn(async () => undefined),
  updateQuestionReportStatus: vi.fn(async () => undefined),
  uploadQuestionImage: vi.fn(async () => 'https://example.com/q.png'),
}));

const chapters: ChapterWithCounts[] = [
  {
    id: 'ch-phy-1',
    subject: 'physics',
    class_level: 11,
    chapter_number: 1,
    title: 'Kinematics',
    slug: 'kinematics',
    is_published: true,
    has_synopsis: true,
    mindmap_count: 1,
    question_count: 3,
  },
];

describe('QuestionBankManager preview rendering', () => {
  beforeEach(() => {
    mockUpdateQuestion.mockClear();
  });

  it('renders plain text, inline math, and bold in preview without enabling raw HTML or mutating edit source', async () => {
    const { container } = render(
      <QuestionBankManager chapters={chapters} onRefresh={async () => undefined} />,
    );

    expect(await screen.findByText(MOCK_PLAIN_QUESTION)).toBeInTheDocument();

    // Bold Markdown renders as <strong>, not literal **
    const strong = screen.getByText('velocity');
    expect(strong.tagName).toBe('STRONG');
    expect(container.textContent).not.toContain('**velocity**');

    // Inline math renders via KaTeX without errors or literal $ delimiters around formulas
    expect(container.querySelector('.katex')).not.toBeNull();
    expect(container.querySelector('.katex-error')).toBeNull();
    expect(container.textContent).not.toContain('$a = 2');

    // Raw HTML tags stay inert text (never parsed as DOM script/img elements)
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('img')).toBeNull();

    // Opening editor preserves exact original Markdown/LaTeX source
    const editButtons = screen.getAllByRole('button', { name: 'Edit question' });
    fireEvent.click(editButtons[0]);

    const questionField = await screen.findByLabelText(/Question Text \(KaTeX\)/i);
    expect((questionField as HTMLTextAreaElement).value).toBe(MOCK_RAW_MATH_QUESTION);

    // Saving submits the exact raw Markdown/LaTeX untouched
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));
    await waitFor(() => expect(mockUpdateQuestion).toHaveBeenCalledTimes(1));
    expect(mockUpdateQuestion.mock.calls[0][0].question_text).toBe(MOCK_RAW_MATH_QUESTION);
  });
});
