import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

const { reduced } = vi.hoisted(() => ({ reduced: { value: false } }));

vi.mock('motion/react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('motion/react')>();
  return { ...actual, useReducedMotion: () => reduced.value };
});

describe('motion primitives', () => {
  beforeEach(() => {
    reduced.value = false;
  });

  it('renders animated content', () => {
    render(
      <Reveal>
        <p>Visible content</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Visible content').closest('[data-reveal]');
    expect(wrapper).toHaveAttribute('data-motion', 'animated');
  });

  it('renders static content under reduced motion', () => {
    reduced.value = true;
    render(
      <Reveal>
        <p>Static content</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Static content').closest('[data-reveal]');
    expect(wrapper).toHaveAttribute('data-motion', 'static');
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
