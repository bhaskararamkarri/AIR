import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AvatarBadge } from './AvatarBadge';

describe('AvatarBadge', () => {
  it('locks square dimensions and disables flex growth and shrinkage', () => {
    const { container } = render(
      <AvatarBadge
        src="https://example.com/avatar.jpg"
        name="Kavuri Pavan Sai With Very Long Name"
        size={34}
      />,
    );

    const badge = container.firstElementChild as HTMLElement;
    expect(badge).not.toBeNull();
    expect(badge.style.width).toBe('34px');
    expect(badge.style.height).toBe('34px');
    expect(badge.style.flexGrow).toBe('0');
    expect(badge.style.flexShrink).toBe('0');
    expect(badge.style.flexBasis).toBe('auto');
    expect(badge).toHaveClass('rounded-full', 'shrink-0', 'overflow-hidden');

    const img = screen.getByRole('img', { name: 'Kavuri Pavan Sai With Very Long Name avatar' });
    expect(img).toHaveClass('h-full', 'w-full', 'object-cover');
  });

  it('shows uppercase initial when photo is missing or fails to load', () => {
    const { rerender } = render(<AvatarBadge src="" name="pavan@air.study" size={34} />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('P')).toBeInTheDocument();

    rerender(<AvatarBadge src="https://example.com/broken.png" name="Bhaskar" size={58} />);
    const img = screen.getByRole('img', { name: 'Bhaskar avatar' });
    fireEvent.error(img);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('B')).toBeInTheDocument();
  });
});
