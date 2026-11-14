import type { Dictionary } from './types';

export const es = {
  meta: {
    title: 'Pablo Bermejo — Maquetador Web',
    description:
      'Portafolio de Pablo Bermejo, maquetador web que crea interfaces web y apps rápidas y responsive.',
  },
  nav: {
    work: 'Trabajo',
    service: 'Servicios',
    experience: 'Experiencia',
    contact: 'Contacto',
    talk: 'Hablemos',
    menu: 'Menú',
    close: 'Cerrar',
    navLabel: 'Principal',
  },
  status: { available: 'Abierto a nuevos proyectos' },
  hero: {
    role: 'Maquetador Web',
    tagline:
      'Convierto diseños en interfaces web y apps rápidas y responsive con HTML, CSS, JavaScript y React.',
    cta: 'Trabajemos juntos',
    socialsLabel: 'Enlaces',
  },
  work: {
    eyebrow: 'Trabajo seleccionado',
    ghost: 'Portafolio',
    viewAll: 'Ver todo en GitHub',
    filters: { all: 'Todo', real: 'Web App', exploration: 'Reto' },
    types: { real: 'Web App', exploration: 'Reto' },
  },
  services: {
    eyebrow: 'Servicios',
    ghost: 'Servicios',
    hint: 'Del diseño a la interfaz desplegada.',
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
  contact: {
    heading: '¿Tienes una web o una app en mente?',
    body: 'Cuéntame qué necesitas y lo convierto en una interfaz clara y responsive, lista para publicar.',
    cta: 'Escríbeme',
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
    skipToContent: 'Saltar al contenido',
    notFoundTitle: 'Página no encontrada',
    notFoundBody: 'La página que buscas no existe.',
    notFoundCta: 'Volver al inicio',
    localeLabel: 'Idioma',
    backToTop: 'Volver arriba',
  },
} satisfies Dictionary;
