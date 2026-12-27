import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { Hero } from './Hero';
import { Portrait } from './Portrait';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('hero', () => {
  it('renders the name as the only h1 with links', () => {
    render(<Hero locale="en" dictionary={en} hasPortrait={false} />);
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
    expect(screen.getByRole('heading', { level: 1, name: 'Pablo Bermejo Pérez' })).toBeVisible();
    expect(screen.getByText('Front-end Developer')).toBeVisible();
    expect(screen.getByRole('link', { name: /Email me/ })).toHaveAttribute(
      'href',
      '#contact',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/dimetuuna',
    );
    expect(screen.getByText('A Coruña · Remote/hybrid')).toBeVisible();
    const cv = screen.getByRole('link', { name: /CV \(PDF\)/ });
    expect(cv).toHaveAttribute('href', '/cv-pablo-bermejo-perez.pdf');
    expect(cv).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: /^LinkedIn$/ })).toHaveAttribute('href','https://www.linkedin.com/in/dimetuuna');
    expect(
      screen.getByRole('link', { name: /Looking for a junior front-end developer/ }),
    ).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /Run a local business/ })).toHaveAttribute(
      'href',
      '#services',
    );
    expect(screen.getAllByRole('link')).toHaveLength(6);
  });

  it('shows initials when the portrait is missing', () => {
    render(
      <Portrait
        name="Pablo Bermejo Pérez"
        src="/videos/portrait.mp4"
        hasAsset={false}
        labels={{ play: 'Play portrait animation', pause: 'Pause portrait animation' }}
      />,
    );
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
    expect(screen.getByText('PB')).toBeVisible();
  });

  it('prefixes the portrait video and poster with the configured base path', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/portfolio');
    render(
      <Portrait
        name="Pablo Bermejo Pérez"
        src="/videos/portrait.mp4"
        hasAsset
        labels={{ play: 'Play portrait animation', pause: 'Pause portrait animation' }}
      />,
    );
    const video = document.querySelector('video');
    expect(video).toHaveAttribute('src', '/portfolio/videos/portrait.mp4');
    expect(video).toHaveAttribute('poster', '/portfolio/images/portrait-poster.webp');
  });

  it('falls back if the portrait video fails to load', () => {
    render(
      <Portrait
        name="Pablo Bermejo Pérez"
        src="/videos/portrait.mp4"
        hasAsset
        labels={{ play: 'Play portrait animation', pause: 'Pause portrait animation' }}
      />,
    );
    const video = document.querySelector('video');
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute('loop');
    expect(screen.getByRole('button', { name: 'Play portrait animation' })).toBeVisible();
    fireEvent.error(video as HTMLVideoElement);
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
  });
});
