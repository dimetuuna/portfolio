import type { Locale } from './dictionaries/types';

export type ExperienceKind = 'work' | 'education';

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  company: string;
  role: Record<Locale, string>;
  start: string;
  end: string;
  note?: Record<Locale, string>;
}

export const experience: ExperienceItem[] = [
  {
    id: 'bermejo-2018',
    kind: 'work',
    company: 'Bermejo Representaciones',
    role: {
      en: 'Self-employed installer & delivery technician',
      es: 'Técnico instalador y reparto (autónomo)',
    },
    start: '2018',
    end: '2025',
    note: {
      en: 'Installation, deliveries, collections and incident resolution.',
      es: 'Instalaciones, entregas, cobros y resolución de incidencias.',
    },
  },
  {
    id: 'bermejo-2011',
    kind: 'work',
    company: 'Bermejo Representaciones',
    role: { en: 'Self-employed installer', es: 'Técnico instalador (autónomo)' },
    start: '2011',
    end: '2012',
  },
  {
    id: 'practicas',
    kind: 'work',
    company: 'Instaladora Coruñesa de Gas / Elinte',
    role: { en: 'Professional internships', es: 'Prácticas profesionales' },
    start: '2006',
    end: '2009',
    note: {
      en: 'Industrial refrigeration, plumbing, heating and low-voltage electricity.',
      es: 'Frío industrial, fontanería, calefacción y electricidad de baja tensión.',
    },
  },
  {
    id: 'cruceiro',
    kind: 'education',
    company: 'IES Cruceiro Baleares',
    role: {
      en: 'Refrigeration and HVAC Technician',
      es: 'Técnico en Instalaciones Frigoríficas y de Climatización',
    },
    start: '2007',
    end: '2009',
  },
  {
    id: 'sabon',
    kind: 'education',
    company: 'IES de Sabón',
    role: {
      en: 'Electrical Equipment and Installations Technician',
      es: 'Técnico en Equipos e Instalaciones Electrotécnicas',
    },
    start: '2004',
    end: '2006',
  },
  {
    id: 'seiscocos',
    kind: 'education',
    company: 'SeisCocos',
    role: {
      en: 'Web Development (HTML5, CSS3, JavaScript ES6)',
      es: 'Desarrollo Web (HTML5, CSS3, JavaScript ES6)',
    },
    start: '2015',
    end: '2015',
  },
  {
    id: 'big-school',
    kind: 'education',
    company: 'BIG school',
    role: {
      en: 'AI Development: Agent Programming',
      es: 'Desarrollo con IA: Programa con Agentes',
    },
    start: '2026',
    end: '2026',
    note: { en: '6 hours', es: '6 h' },
  },
];

export const workExperience = experience.filter((item) => item.kind === 'work');
export const education = experience.filter((item) => item.kind === 'education');
