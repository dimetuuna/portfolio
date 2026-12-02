import { existsSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import nextConfig from '../next.config';
import GlobalNotFound, { metadata } from './global-not-found';

describe('global not found', () => {
  it('replaces the locale catch-all that served a 200 for /en/404', () => {
    expect(existsSync('app/[locale]/[...rest]/page.tsx')).toBe(false);
  });

  it('is enabled in next config', () => {
    expect(nextConfig.experimental).toMatchObject({ globalNotFound: true });
  });

  it('keeps the exported 404 out of the index', () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.title).toMatch(/Page not found/);
  });

  it('renders a way back to the portfolio', () => {
    render(<GlobalNotFound />);

    expect(
      screen.getByRole('heading', { level: 1, name: /page not found/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /portfolio/i })).toHaveAttribute(
      'href',
      expect.stringContaining('/en'),
    );
    expect(screen.getByRole('link', { name: /español/i })).toHaveAttribute(
      'href',
      expect.stringContaining('/es'),
    );
    expect(screen.getByText(/does not exist/i)).toBeInTheDocument();
  });
});
