import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { Hero } from './Hero';
import { Portrait } from './Portrait';

describe('hero', () => {
  it('renders the name as the only h1 with social links', () => {
    render(<Hero locale="en" dictionary={en} hasPortrait={false} />);
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
    expect(screen.getByRole('heading', { level: 1, name: 'Alex Rivera' })).toBeVisible();
    expect(screen.getByText('UI/UX Designer')).toBeVisible();
    expect(screen.getByRole('link', { name: /Let's collaborate/ })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'Dribbble' })).toHaveAttribute('href', 'https://dribbble.com/');
    expect(screen.getAllByRole('link')).toHaveLength(5);
  });

  it('shows initials when the portrait is missing', () => {
    render(<Portrait name="Alex Rivera" src="/images/portrait.webp" hasAsset={false} />);
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
    expect(screen.getByText('AR')).toBeVisible();
  });

  it('falls back if the portrait fails to load', () => {
    render(<Portrait name="Alex Rivera" src="/images/portrait.webp" hasAsset />);
    fireEvent.error(screen.getByRole('img', { name: 'Portrait of Alex Rivera' }));
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
  });
});
