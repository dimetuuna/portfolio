import type { Locale } from './dictionaries/types';

export interface ExperienceItem {
  company: string;
  role: Record<Locale, string>;
  start: string;
  end: string | null;
}

export const experience: ExperienceItem[] = [
  {
    company: 'Northwind Studio',
    role: { en: 'UI/UX & Product Designer', es: 'Diseñador UI/UX y Producto' },
    start: 'Nov 2025',
    end: null,
  },
  {
    company: 'Mikan Team',
    role: { en: 'Creative Director', es: 'Director Creativo' },
    start: 'Aug 2025',
    end: null,
  },
  {
    company: 'Contoso',
    role: { en: 'Interaction Designer', es: 'Diseñador de Interacción' },
    start: 'Jan 2022',
    end: 'Aug 2025',
  },
  {
    company: 'Globex',
    role: { en: 'Visual Designer', es: 'Diseñador Visual' },
    start: 'Feb 2017',
    end: 'Mar 2019',
  },
];
