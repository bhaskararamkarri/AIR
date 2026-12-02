import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PaletteDrawer } from '../PaletteDrawer';
import { QuestionCard } from '../QuestionCard';
import type { Question, TestResponseMap } from '../../../types/database';

const questions: Question[] = [
  {
    id: 'q1',
    chapter_id: 'c1',
    subject: 'botany',
    pyq_year: 2023,
    question_text: 'Where does EcoRI cut?',
    image_url: null,
    options: ['Between G and A', 'Between A and A', 'Between A and T', 'Between T and C'],
    correct_index: 0,
    explanation: 'EcoRI cuts between G and A.',
    difficulty: 'easy',
  },
  {
    id: 'q2',
    chapter_id: 'c1',
    subject: 'physics',
    pyq_year: 2023,
    question_text: 'Unit of force?',
    image_url: null,
    options: ['Joule', 'Newton', 'Watt', 'Pascal'],
    correct_index: 1,
    explanation: 'SI unit of force is Newton.',
    difficulty: 'easy',
  },
];

describe('CBT QuestionCard & PaletteDrawer', () => {
  it('triggers option selection and displays instant NCERT explanation when enabled', () => {
    const onSelectOption = vi.fn();
    render(
      <QuestionCard
        question={questions[0]}
        questionNumber={1}
        selectedIndex={0}
        instantSolution={true}
        onSelectOption={onSelectOption}
      />,
    );

    expect(screen.getByText(/NCERT Explanation/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText('Between A and A'));
    expect(onSelectOption).toHaveBeenCalledWith(1);
  });

  it('displays counts and jumps to selected question from PaletteDrawer', () => {
    const responses: TestResponseMap = {
      q1: { selected_index: 0, marked_for_review: false, visited: true },
    };
    const onSelectQuestion = vi.fn();
    const onClose = vi.fn();
    const onSubmitTest = vi.fn();

    render(
      <PaletteDrawer
        open={true}
        onClose={onClose}
        questions={questions}
        responses={responses}
        currentIndex={0}
        onSelectQuestion={onSelectQuestion}
        onSubmitTest={onSubmitTest}
      />,
    );

    expect(screen.getByText('Answered (1)')).toBeInTheDocument();
    expect(screen.getByText('Not Visited (1)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '2' }));
    expect(onSelectQuestion).toHaveBeenCalledWith(1);
    expect(onClose).toHaveBeenCalled();
  });
});
