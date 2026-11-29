import { locales, type Locale } from '@/content/dictionaries/types';

export { locales };
export type { Locale };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = '') {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return path ? `/${locale}${suffix}` : `/${locale}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

export function preferredLocale(language: string): Locale {
  return language.trim().toLowerCase().startsWith('es') ? 'es' : 'en';
}

export function switchLocalePath(pathname: string, target: Locale, hash = '') {
  const [path, existingHash = ''] = pathname.split('#');
  const [, first, ...rest] = path.split('/');
  const tail = isLocale(first) ? rest.join('/') : path.replace(/^\//, '');
  const finalHash = hash || (existingHash ? `#${existingHash}` : '');
  return `/${target}${tail ? `/${tail}` : ''}${finalHash}`;
}
