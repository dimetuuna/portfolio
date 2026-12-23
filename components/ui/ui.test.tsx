import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AdaptiveImage } from './AdaptiveImage';
import { ArrowButton } from './ArrowButton';
import { ArtworkPlaceholder } from './ArtworkPlaceholder';
import { GhostWord } from './GhostWord';
import { SectionHeading } from './SectionHeading';
import { StatusPill } from './StatusPill';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('UI primitives', () => {
  it('renders the availability pill as a link to the contact section', () => {
    render(<StatusPill label="Open to new projects" href="#contact" />);
    expect(screen.getByRole('link', { name: 'Open to new projects' })).toHaveAttribute(
      'href',
      '#contact',
    );
    expect(screen.getByTestId('status-dot')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a link or a button', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<ArrowButton href="#contact">Contact</ArrowButton>);
    expect(screen.getByRole('link', { name: /Contact/ })).toHaveAttribute('href', '#contact');

    rerender(<ArrowButton onClick={onClick}>Contact</ArrowButton>);
    await userEvent.click(screen.getByRole('button', { name: /Contact/ }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('marks ghost words as decorative', () => {
    render(<GhostWord>Portfolio</GhostWord>);
    expect(screen.getByText('Portfolio')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a section heading with an h2', () => {
    render(<SectionHeading eyebrow="Selected Work" ghost="Portfolio" />);
    expect(screen.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
  });

  it('derives initials for artwork placeholders', () => {
    render(<ArtworkPlaceholder label="Northwind Analytics" accent="clay" />);
    expect(screen.getByText('NA')).toBeVisible();
  });

  it('prefixes local image sources with the configured base path', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/portfolio');
    render(
      <AdaptiveImage
        src="/images/work/rest-countries-api.webp"
        alt="Cover"
        width={800}
        height={500}
        fallback={null}
      />,
    );
    expect(screen.getByRole('img', { name: 'Cover' })).toHaveAttribute(
      'src',
      '/portfolio/images/work/rest-countries-api.webp',
    );
  });

  it('falls back when an image fails', () => {
    render(
      <AdaptiveImage
        src="/missing.webp"
        alt="Cover"
        width={800}
        height={500}
        fallback={<span>Fallback cover</span>}
      />,
    );
    fireEvent.error(screen.getByRole('img', { name: 'Cover' }));
    expect(screen.getByText('Fallback cover')).toBeVisible();
  });
});
