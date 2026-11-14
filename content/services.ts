import type { Locale } from './dictionaries/types';

export interface Service {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  images: string[];
}

export const services: Service[] = [
  {
    id: 'uiux',
    title: { en: 'UIUX Design', es: 'Diseño UIUX' },
    description: {
      en: 'Clear, user-focused interfaces for dashboards, mobile apps and websites.',
      es: 'Interfaces claras y centradas en el usuario para dashboards, apps móviles y sitios web.',
    },
    images: [
      '/images/services/uiux-01.webp',
      '/images/services/uiux-02.webp',
      '/images/services/uiux-03.webp',
    ],
  },
  {
    id: 'web',
    title: { en: 'Web Design & Dev', es: 'Diseño y Desarrollo Web' },
    description: {
      en: 'Editorial layouts, responsive systems and production-ready front ends.',
      es: 'Layouts editoriales, sistemas responsive y front ends listos para producción.',
    },
    images: [
      '/images/services/web-01.webp',
      '/images/services/web-02.webp',
      '/images/services/web-03.webp',
    ],
  },
  {
    id: 'branding',
    title: { en: 'Branding', es: 'Branding' },
    description: {
      en: 'Identity systems that keep a product recognizable across every touchpoint.',
      es: 'Sistemas de identidad que mantienen un producto reconocible en cada punto de contacto.',
    },
    images: [
      '/images/services/branding-01.webp',
      '/images/services/branding-02.webp',
      '/images/services/branding-03.webp',
    ],
  },
];
