import { existsSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import nextConfig from '../next.config';
import GlobalNotFound, { metadata } from './global-not-found';

vi.mock('next/font/google', () => ({
  Inter_Tight: () => ({ variable: 'mock-font-variable', className: 'mock-font-class' }),
}));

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

  it('reuses the hero headline with the inverted plate', () => {
    render(<GlobalNotFound />);

    const heading = screen.getByRole('heading', { level: 1, name: '404' });
    const plate = heading.querySelector('.hero-plate');

    // La placa debe ser una caja directa del h1, como en el hero: envolverla
    // en otra caja desplaza la linea base respecto al digito macizo.
    expect(heading.querySelector(':scope > .hero-plate')).toHaveClass('bg-ink');
    expect(plate?.querySelector('.hero-word')).toHaveTextContent('40');
    expect(plate?.querySelector('.text-paper')).toBeInTheDocument();
  });

  it('keeps the hero copy structure', () => {
    render(<GlobalNotFound />);

    expect(screen.getByText('Nothing here. Yet.')).toBeInTheDocument();
    expect(screen.getByText(/page not found/i)).toBeInTheDocument();
    expect(screen.getByText(/leads nowhere/i)).toBeInTheDocument();
  });

  it('offers a way back to the portfolio and to the spanish version', () => {
    render(<GlobalNotFound />);

    expect(screen.getByRole('link', { name: /back to the portfolio/i })).toHaveAttribute(
      'href',
      expect.stringContaining('/en'),
    );
    expect(screen.getByRole('link', { name: /ver en español/i })).toHaveAttribute(
      'href',
      expect.stringContaining('/es'),
    );
  });
});
