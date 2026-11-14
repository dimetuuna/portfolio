import type { Locale } from './dictionaries/types';

export type ProjectCategory = 'real' | 'exploration';
export type ToolId = 'figma' | 'framer';

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  tags: string[];
  summary: Record<Locale, string>;
  services: Record<Locale, string[]>;
  timeline: string;
  tools: ToolId[];
  cover: string;
  gallery: string[];
  liveUrl?: string;
  accent: 'ink' | 'clay' | 'sand' | 'cocoa';
}

export const projects: Project[] = [
  {
    slug: 'bloomcare',
    title: 'BloomCare',
    year: '2025',
    category: 'real',
    tags: ['Landing Page', 'Northline Studio'],
    summary: {
      en: 'A calm, conversion-focused landing page for a mental health app that makes daily care feel approachable and human.',
      es: 'Una landing calmada y enfocada en conversión para una app de salud mental que hace que el cuidado diario se sienta cercano y humano.',
    },
    services: {
      en: ['UI/UX Design', 'Web Design'],
      es: ['Diseño UI/UX', 'Diseño Web'],
    },
    timeline: '4 Weeks',
    tools: ['figma', 'framer'],
    cover: '/images/work/bloomcare.webp',
    gallery: ['/images/work/bloomcare-01.webp', '/images/work/bloomcare-02.webp'],
    liveUrl: 'https://example.com/bloomcare',
    accent: 'clay',
  },
  {
    slug: 'fragwater',
    title: 'FragWater',
    year: '2025',
    category: 'real',
    tags: ['Landing Page', 'Northline Studio'],
    summary: {
      en: 'A modern luxury fragrance brand brought to life through a clean, elegant and high-end landing page experience.',
      es: 'Una marca moderna de perfumes de lujo llevada a una experiencia web limpia, elegante y de alta gama.',
    },
    services: {
      en: ['UI/UX Design', 'Web Design'],
      es: ['Diseño UI/UX', 'Diseño Web'],
    },
    timeline: '4 Weeks',
    tools: ['figma', 'framer'],
    cover: '/images/work/fragwater.webp',
    gallery: ['/images/work/fragwater-01.webp', '/images/work/fragwater-02.webp'],
    liveUrl: 'https://example.com/fragwater',
    accent: 'cocoa',
  },
  {
    slug: 'northwind',
    title: 'Northwind',
    year: '2024',
    category: 'exploration',
    tags: ['Dashboard', 'Self-initiated'],
    summary: {
      en: 'An analytics dashboard concept that turns dense operational data into a calm, readable daily workspace.',
      es: 'Un concepto de dashboard analítico que convierte datos operativos densos en un espacio de trabajo diario calmado y legible.',
    },
    services: {
      en: ['Product Design', 'Design System'],
      es: ['Diseño de Producto', 'Sistema de Diseño'],
    },
    timeline: '3 Weeks',
    tools: ['figma'],
    cover: '/images/work/northwind.webp',
    gallery: ['/images/work/northwind-01.webp', '/images/work/northwind-02.webp'],
    accent: 'ink',
  },
  {
    slug: 'orbit',
    title: 'Orbit',
    year: '2024',
    category: 'exploration',
    tags: ['Mobile App', 'Self-initiated'],
    summary: {
      en: 'A personal finance app exploration focused on making everyday money decisions feel lighter and more legible.',
      es: 'Una exploración de app de finanzas personales centrada en hacer que las decisiones diarias de dinero se sientan más ligeras y claras.',
    },
    services: {
      en: ['Mobile Design', 'Prototyping'],
      es: ['Diseño Mobile', 'Prototipado'],
    },
    timeline: '2 Weeks',
    tools: ['figma', 'framer'],
    cover: '/images/work/orbit.webp',
    gallery: ['/images/work/orbit-01.webp', '/images/work/orbit-02.webp'],
    accent: 'sand',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
