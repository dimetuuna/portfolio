import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('contact', () => {
  it('renders the closing heading and mailto CTA', () => {
    render(<ContactSection locale="en" dictionary={en} />);
    expect(
      screen.getByRole('heading', { level: 2, name: /Have a web or an app in mind/i }),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: /Email me/ })).toHaveAttribute(
      'href',
      'mailto:dimetuuna@gmail.com',
    );
  });

  it('renders the footer with rights and locale switch', () => {
    render(<Footer locale="en" dictionary={en} />);
    expect(screen.getByText(/Pablo Bermejo Pérez/)).toBeVisible();
    expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute('href', '/es');
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/dimetuuna',
    );
    expect(screen.getByRole('link', { name: /Back to top/ })).toHaveAttribute('href', '#main');
    expect(screen.getByText('Back on top')).toBeInTheDocument();
  });
});
