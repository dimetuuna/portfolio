import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

describe('motion primitives', () => {
  it('renders reveal content with a CSS animation hook', () => {
    render(
      <Reveal>
        <p>Visible content</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Visible content').closest('[data-reveal]');
    expect(wrapper).toHaveClass('reveal');
  });

  it('keeps the accessible name of split text', () => {
    render(<SplitText text="Alex Rivera" />);
    expect(screen.getByRole('group', { name: 'Alex Rivera' })).toBeVisible();
  });

  it('splits long unbroken words safely', () => {
    render(<SplitText text="Extraordinarily" />);
    expect(screen.getByRole('group', { name: 'Extraordinarily' })).toBeVisible();
  });
});
