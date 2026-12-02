import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

const usePathname = vi.fn();
vi.mock('next/navigation', () => ({ usePathname: () => usePathname() }));

import { LocaleTitle } from './LocaleTitle';

const titles = { en: 'Page not found', es: 'Página no encontrada' };

describe('locale title', () => {
  it('uses the spanish title on spanish paths', () => {
    usePathname.mockReturnValue('/es/no-existe');
    render(<LocaleTitle titles={titles} />);

    expect(document.title).toBe('Página no encontrada');
  });

  it('uses the english title on english paths', () => {
    usePathname.mockReturnValue('/en/no-existe');
    render(<LocaleTitle titles={titles} />);

    expect(document.title).toBe('Page not found');
  });

  it('falls back to english for unknown paths', () => {
    usePathname.mockReturnValue('/random');
    render(<LocaleTitle titles={titles} />);

    expect(document.title).toBe('Page not found');
  });
});
