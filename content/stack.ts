import type { Locale } from '@/content/dictionaries/types';

export interface StackGroup {
  id: string;
  label: Record<Locale, string>;
  items: string[];
}

export interface SpokenLanguage {
  id: string;
  name: Record<Locale, string>;
  level: Record<Locale, string>;
}

export const stackGroups: StackGroup[] = [
  {
    id: 'languages',
    label: { en: 'Languages', es: 'Lenguajes' },
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frameworks',
    label: { en: 'Frameworks & libraries', es: 'Frameworks y librerías' },
    items: ['React', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'tools',
    label: { en: 'Tools', es: 'Herramientas' },
    items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vercel', 'Netlify'],
  },
  {
    id: 'testing',
    label: { en: 'Testing', es: 'Testing' },
    items: ['Vitest', 'Playwright', 'Testing Library'],
  },
];

export const spokenLanguages: SpokenLanguage[] = [
  {
    id: 'spanish',
    name: { en: 'Spanish', es: 'Español' },
    level: { en: 'Native', es: 'Nativo' },
  },
  {
    id: 'galician',
    name: { en: 'Galician', es: 'Gallego' },
    level: { en: 'Native', es: 'Nativo' },
  },
  {
    id: 'english',
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'Intermediate', es: 'Intermedio' },
  },
];
