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
      screen.getByRole('heading', { level: 2, name: /Have a project or a junior role in mind?/i }),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: /Contact me/ })).toHaveAttribute(
      'href',
      'mailto:dimetuuna@gmail.com',
    );
    expect(screen.getByRole('link', { name: 'Freelancer' })).toHaveAttribute(
      'href',
      'https://www.freelancer.com/u/fb552eee3214ad5',
    );
    expect(screen.getByText('A Coruña · Remote/hybrid')).toBeVisible();
    const cv = screen.getByRole('link', { name: 'CV (PDF)' });
    expect(cv).toHaveAttribute('href', '/cv-pablo-bermejo-perez.pdf');
    expect(cv).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href','https://www.linkedin.com/in/dimetuuna');
  });

  it('renders the footer with rights and socials', () => {
    render(<Footer dictionary={en} />);
    expect(screen.getByText(/Pablo Bermejo Pérez/)).toBeVisible();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/dimetuuna',
    );
    expect(screen.getByRole('link', { name: 'Freelancer' })).toHaveAttribute(
      'href',
      'https://www.freelancer.com/u/fb552eee3214ad5',
    );
    expect(screen.getByRole('link', { name: /Back to top/ })).toHaveAttribute('href', '#main');
    expect(screen.getByText('Back on top')).toBeInTheDocument();
  });
});
