import { describe, expect, it } from 'vitest';
import { isLocale, localePath, otherLocale, preferredLocale, switchLocalePath } from './i18n';

describe('i18n helpers', () => {
  it('validates locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale('')).toBe(false);
  });

  it('builds locale paths', () => {
    expect(localePath('en')).toBe('/en');
    expect(localePath('es', '/work/fragwater')).toBe('/es/work/fragwater');
    expect(localePath('en', 'work/fragwater')).toBe('/en/work/fragwater');
  });

  it('switches locale while preserving path and hash', () => {
    expect(switchLocalePath('/en/work/fragwater', 'es')).toBe('/es/work/fragwater');
    expect(switchLocalePath('/es/work/fragwater#gallery', 'en')).toBe('/en/work/fragwater#gallery');
    expect(switchLocalePath('/', 'es')).toBe('/es');
    expect(switchLocalePath('/en', 'es')).toBe('/es');
  });

  it('detects Spanish browser languages and defaults to English', () => {
    expect(preferredLocale('es-ES')).toBe('es');
    expect(preferredLocale('ES')).toBe('es');
    expect(preferredLocale('en-US')).toBe('en');
    expect(preferredLocale('')).toBe('en');
  });

  it('returns the other locale', () => {
    expect(otherLocale('en')).toBe('es');
    expect(otherLocale('es')).toBe('en');
  });
});
