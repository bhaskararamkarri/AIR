import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MarkdownMath } from './MarkdownMath';

describe('science reading', () => {
  it('reveals a plain term while preserving links, headings, and chemical notation', () => {
    const { container } = render(
      <MarkdownMath
        recall
        skipHeadingAt={1}
        content={'## Lesson title\n\n### **Reaction**\n\n[**Reference**](/notes) and **water**: ' + '$\\ce{2H2 + O2 -> 2H2O}$'}
      />,
    );

    expect(screen.queryByRole('heading', { name: 'Lesson title' })).toBeNull();
    expect(screen.getByRole('heading', { name: 'Reaction' })).toBeInTheDocument();
    expect(within(screen.getByRole('link', { name: 'Reference' })).queryByRole('button')).toBeNull();
    const prompt = screen.getByRole('button', { name: 'Reveal hidden term' });
    fireEvent.click(prompt);
    expect(prompt).toHaveAccessibleName('water. Hide term');
    expect(prompt).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('.katex math msub')).not.toBeNull();
    expect(container.querySelector('.katex-error')).toBeNull();
  });
});
