import type { Dictionary } from './types';

export const es = {
  meta: {
    title: 'Pablo Bermejo — Front-End Developer',
    description:
      'Portafolio de Pablo Bermejo, maquetador web en A Coruña que crea interfaces rápidas, accesibles y responsive con React, TypeScript y CSS moderno.',
  },
  nav: {
    work: 'Trabajo',
    experience: 'Experiencia',
    contact: 'Contacto',
    talk: 'Hablemos',
    menu: 'Menú',
    close: 'Cerrar',
    navLabel: 'Principal',
  },
  status: { available: 'Disponible para nuevos proyectos' },
  hero: {
    greeting: 'Hola, soy Pablo.',
    role: 'Front-end Developer',
    tagline: 'Interfaces rápidas y responsive desde el diseño.',
    description:
      'Construyo webs e interfaces rápidas, claras y accesibles con React, Next.js y TypeScript. Elige tu puerta:',
    cta: 'Escríbeme',
    doors: {
      junior: '¿Buscas un junior frontend?',
      juniorHint: 'Proyectos, CV y GitHub',
      business: '¿Tienes un negocio local?',
      businessHint: 'Web esencial o arreglo de la tuya',
    },
  },
  recruiter: { location: 'A Coruña · Remoto/híbrido', cv: 'CV (PDF)' },
  services: {
    eyebrow: 'Servicios',
    ghost: 'Servicios',
    note: 'Para negocios locales.',
    intro:
      'Si tienes un negocio en A Coruña y alrededores y necesitas una web sencilla que se entienda a la primera, te la hago sin líos.',
    items: [
      {
        title: 'Web o landing esencial',
        body: 'Una página clara y rápida con lo que ofreces, dónde estás y cómo contactarte. Pensada para el móvil y fácil de leer.',
      },
      {
        title: 'Mejora o arreglo de tu web',
        body: 'Si tu web se ve mal en el móvil, va lenta o algo no funciona, reviso el problema y te digo qué se puede arreglar antes de tocar nada.',
      },
      {
        title: 'Contacto directo, sin intermediarios',
        body: 'Hablas conmigo de principio a fin. Antes de empezar queda claro qué entra, qué no entra y cuánto tardaría; sin promesas raras.',
      },
    ],
    closing: 'Cuéntame qué necesitas y lo hablamos sin compromiso.',
    cta: 'Escríbeme',
  },
  work: {
    eyebrow: 'Trabajos',
    ghost: 'Portafolio',
    viewAll: 'Ver todo en GitHub',
    featured: 'Proyectos destacados',
    practice: 'Práctica y componentes',
    filters: { all: 'Todo', real: 'Web App', exploration: 'Reto' },
    types: { real: 'Web App', exploration: 'Reto' },
    caseStudy: {
      label: 'Mini caso',
      problem: 'Problema',
      decision: 'Decisión',
      result: 'Resultado',
    },
  },
  experience: {
    eyebrow: 'Experiencia',
    ghost: 'Experiencia',
    note: 'De las instalaciones a las interfaces.',
    work: 'Experiencia profesional',
    education: 'Formación',
    intro:
      'Autonomía, atención al detalle y resolución de incidencias de mi etapa anterior, ahora aplicadas al desarrollo frontend.',
  },
  stack: {
    eyebrow: 'Herramientas',
    ghost: 'Stack',
    note: 'Con lo que construyo.',
    intro:
      'Los lenguajes, frameworks y herramientas detrás de cada proyecto: del primer layout a la interfaz desplegada.',
    spoken: 'Idiomas',
  },
  contact: {
    heading: '¿Tienes un proyecto o un puesto junior en mente?',
    body: 'Escríbeme a dimetuuna@gmail.com, cuéntame qué necesitas y lo hablamos sin compromiso.',
    cta: 'Contáctame',
    emailLabel: 'Email',
    rights: 'Todos los derechos reservados.',
  },
  common: {
    back: 'Volver',
    livePreview: 'Vista previa',
    code: 'Código',
    contactMe: 'Contáctame',
    nextProject: 'Siguiente proyecto',
    service: 'Servicio',
    timeline: 'Contexto',
    tools: 'Herramientas',
    learned: 'Qué aprendí',
    skipToContent: 'Saltar al contenido',
    notFoundTitle: 'Página no encontrada',
    notFoundBody: 'La página que buscas no existe.',
    notFoundCta: 'Volver al inicio',
    localeLabel: 'Idioma',
    backToTop: 'Volver arriba',
    backOnTop: 'Volver arriba',
    playPortrait: 'Reproducir la animación del retrato',
    pausePortrait: 'Pausar la animación del retrato',
    mainContent: 'Contenido principal',
    theme: 'Tema',
    comingSoon: 'próximamente',
  },
} satisfies Dictionary;
