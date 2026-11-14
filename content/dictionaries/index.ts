import type { Dictionary, Locale } from './types';
import { en } from './en';
import { es } from './es';

export const dictionaries = { en, es } as const;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
