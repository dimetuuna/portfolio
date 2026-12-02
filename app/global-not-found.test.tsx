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
  });

  it('reuses the hero headline with the inverted plate', () => {
    const { container } = render(<GlobalNotFound />);

    const headings = container.querySelectorAll('h1');
    expect(headings).toHaveLength(2);

    for (const heading of headings) {
      const plate = heading.querySelector('.hero-plate');

      // La placa debe ser una caja directa del h1, como en el hero: envolverla
      // en otra caja desplaza la linea base respecto al digito macizo.
      expect(heading.querySelector(':scope > .hero-plate')).toHaveClass('bg-ink');
      expect(plate?.querySelector('.hero-word')).toHaveTextContent('40');
      expect(plate?.querySelector('.text-paper')).toBeInTheDocument();
    }
  });

  it('carries both locales so the path can pick one', () => {
    const { container } = render(<GlobalNotFound />);

    const en = container.querySelector('[data-lang="en"]');
    const es = container.querySelector('[data-lang="es"]');

    expect(en).toHaveTextContent('Page not found');
    expect(en).toHaveTextContent('Back to home');
    expect(en?.querySelector('a[href^="/es"]')).toBeInTheDocument();
    expect(en?.querySelector('[data-locale-link="es"]')).toBeInTheDocument();

    expect(es).toHaveTextContent('Página no encontrada');
    expect(es).toHaveTextContent('Volver al inicio');
    expect(es?.querySelector('a[href^="/en"]')).toBeInTheDocument();
    expect(es?.querySelector('[data-locale-link="en"]')).toBeInTheDocument();
  });

  it('detects the locale from the path before paint', () => {
    render(<GlobalNotFound />);

    const scripts = [...document.querySelectorAll('script')].map((el) => el.textContent ?? '');
    const localeScript = scripts.find((code) => code.includes('data-locale'));

    expect(localeScript).toBeDefined();
    expect(localeScript).toContain('data-locale');
    expect(localeScript).toContain("'es'");
  });

  it('offers a way back to the portfolio', () => {
    render(<GlobalNotFound />);

    // El bloque que no toca el idioma queda oculto por CSS, asi que las
    // queries por rol necesitan incluir los elementos ocultos.
    expect(screen.getByRole('link', { name: /back to home/i, hidden: true })).toHaveAttribute(
      'href',
      expect.stringContaining('/en'),
    );
    expect(screen.getByRole('link', { name: /volver al inicio/i, hidden: true })).toHaveAttribute(
      'href',
      expect.stringContaining('/es'),
    );
  });
});
