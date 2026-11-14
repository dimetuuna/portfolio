import type { Locale } from './dictionaries/types';

export interface Service {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  images: string[];
}

export const services: Service[] = [
  {
    id: 'layout',
    title: { en: 'Web Layout', es: 'Maquetación Web' },
    description: {
      en: 'From design to semantic HTML, modern CSS, responsive layouts and accessible components.',
      es: 'Del diseño a HTML semántico, CSS moderno, layouts responsive y componentes accesibles.',
    },
    images: [
      '/images/services/layout-01.webp',
      '/images/services/layout-02.webp',
      '/images/services/layout-03.webp',
    ],
  },
  {
    id: 'apps',
    title: { en: 'Web Apps', es: 'Apps Web' },
    description: {
      en: 'Interfaces with React, TypeScript, forms, state and API integration.',
      es: 'Interfaces con React, TypeScript, formularios, estado e integración de APIs.',
    },
    images: [
      '/images/services/apps-01.webp',
      '/images/services/apps-02.webp',
      '/images/services/apps-03.webp',
    ],
  },
  {
    id: 'deploy',
    title: { en: 'Deploy & Performance', es: 'Despliegue y Rendimiento' },
    description: {
      en: 'Vercel and Netlify deploys, performance checks, responsive QA and final polish.',
      es: 'Despliegues en Vercel y Netlify, comprobaciones de rendimiento, QA responsive y pulido final.',
    },
    images: [
      '/images/services/deploy-01.webp',
      '/images/services/deploy-02.webp',
      '/images/services/deploy-03.webp',
    ],
  },
];
