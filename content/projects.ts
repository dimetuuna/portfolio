import type { Locale } from './dictionaries/types';

export type ProjectCategory = 'real' | 'exploration';
export type ToolId =
  | 'html'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'vite'
  | 'leaflet'
  | 'git'
  | 'github'
  | 'vercel'
  | 'netlify';

export interface CaseStudy {
  problem: Record<Locale, string>;
  decision: Record<Locale, string>;
  result: Record<Locale, string>;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  tags: string[];
  summary: Record<Locale, string>;
  caseStudy?: CaseStudy;
  metaDescription: Record<Locale, string>;
  learned: Record<Locale, string>;
  services: Record<Locale, string[]>;
  timeline: string;
  tools: ToolId[];
  cover: string;
  gallery: string[];
  liveUrl?: string;
  repoUrl: string;
  accent: 'ink' | 'clay' | 'sand' | 'cocoa';
}

export const projects: Project[] = [
  {
    slug: 'rest-countries-api',
    title: 'REST Countries API',
    year: '2026',
    category: 'real',
    tags: ['React', 'TypeScript', 'REST API', 'Dark Mode'],
    summary: {
      en: 'Problem: search and filter country data without page reloads. Decision: typed state with TypeScript and persistent dark mode. Result: a real data interface that stays fast and readable in light and dark themes.',
      es: 'Problema: buscar y filtrar información de países sin recargar la página. Decisión: estado tipado con TypeScript y modo oscuro persistente. Resultado: una interfaz de datos real, rápida y legible en claro y oscuro.',
    },
    caseStudy: {
      problem: {
        en: 'Search and filter country data without page reloads.',
        es: 'Buscar y filtrar información de países sin recargar la página.',
      },
      decision: {
        en: 'Typed state with TypeScript and persistent dark mode.',
        es: 'Estado tipado con TypeScript y modo oscuro persistente.',
      },
      result: {
        en: 'A real data interface that stays fast and readable in light and dark themes.',
        es: 'Una interfaz de datos real, rápida y legible en claro y oscuro.',
      },
    },
    metaDescription: {
      en: 'Country explorer with search, region filters, detail pages and persistent dark mode. Built with React, TypeScript and the REST Countries API.',
      es: 'Explorador de países con búsqueda, filtros por región, páginas de detalle y modo oscuro persistente. Hecho con React, TypeScript y REST Countries.',
    },
    learned: {
      en: 'How to fetch and combine REST data, type API responses in TypeScript, and keep a theme preference in localStorage without a framework.',
      es: 'Cómo obtener y combinar datos REST, tipar respuestas de API en TypeScript y mantener una preferencia de tema en localStorage sin framework.',
    },
    services: {
      en: ['Front-end Development', 'API Integration'],
      es: ['Desarrollo Front-end', 'Integración de API'],
    },
    timeline: 'Frontend Mentor',
    tools: ['react', 'typescript', 'vite', 'vercel', 'git'],
    cover: '/images/work/rest-countries-api.webp',
    gallery: [
      '/images/work/rest-countries-api-01.webp',
      '/images/work/rest-countries-api-02.webp',
    ],
    liveUrl: 'https://rest-countries-api-fawn-delta.vercel.app',
    repoUrl: 'https://github.com/dimetuuna/rest-countries-api',
    accent: 'ink',
  },
  {
    slug: 'multi-step-form',
    title: 'Multi-step Form',
    year: '2026',
    category: 'real',
    tags: ['TypeScript', 'Vite', 'Forms', 'Responsive'],
    summary: {
      en: 'Problem: a long form that neither overwhelms nor loses data between steps. Decision: split it into steps with validation at each one and a final summary. Result: the pattern real sign-up flows use, working on mobile and desktop.',
      es: 'Problema: un formulario largo que no abrume ni pierda datos entre pasos. Decisión: dividirlo en pasos con validación en cada uno y resumen final. Resultado: el patrón que usan los procesos de alta reales, usable en móvil y escritorio.',
    },
    caseStudy: {
      problem: {
        en: 'A long form that neither overwhelms nor loses data between steps.',
        es: 'Un formulario largo que no abrume ni pierda datos entre pasos.',
      },
      decision: {
        en: 'Split it into steps, with validation at each one and a final summary.',
        es: 'Dividirlo en pasos, con validación en cada uno y resumen final.',
      },
      result: {
        en: 'The pattern real sign-up flows use, working on mobile and desktop.',
        es: 'El patrón que usan los procesos de alta reales, usable en móvil y escritorio.',
      },
    },
    metaDescription: {
      en: 'Responsive multi-step subscription form with validation, plan selection and a summary step, built with Vite and TypeScript without a UI framework.',
      es: 'Formulario de suscripción por pasos con validación, selección de plan y resumen final, hecho con Vite y TypeScript sin framework de UI.',
    },
    learned: {
      en: 'How to manage multi-step state and validation by hand, and how much accessibility work a form needs before any library touches it.',
      es: 'Cómo gestionar estado y validación de un formulario por pasos a mano, y cuánto trabajo de accesibilidad necesita antes de que cualquier librería intervenga.',
    },
    services: {
      en: ['Front-end Development', 'Accessible Forms'],
      es: ['Desarrollo Front-end', 'Formularios Accesibles'],
    },
    timeline: 'Frontend Mentor',
    tools: ['typescript', 'vite', 'css', 'vercel', 'git'],
    cover: '/images/work/multi-step-form.webp',
    gallery: ['/images/work/multi-step-form-01.webp', '/images/work/multi-step-form-02.webp'],
    liveUrl: 'https://multi-step-form-phi.vercel.app',
    repoUrl: 'https://github.com/dimetuuna/multi-step-form',
    accent: 'clay',
  },
  {
    slug: 'weather-app',
    title: 'Weather App',
    year: '2026',
    category: 'real',
    tags: ['JavaScript', 'Vite', 'Open-Meteo', 'Accessibility'],
    summary: {
      en: 'Problem: present live data from an external API clearly. Decision: consume Open-Meteo and build accessibility in from the start. Result: real data presented so anyone can understand it, keyboard included.',
      es: 'Problema: mostrar datos en vivo de una API externa de forma clara. Decisión: consumir Open-Meteo y cuidar la accesibilidad desde el principio. Resultado: datos reales presentados para que cualquiera los entienda, también con teclado.',
    },
    caseStudy: {
      problem: {
        en: 'Present live data from an external API clearly.',
        es: 'Mostrar datos en vivo de una API externa de forma clara.',
      },
      decision: {
        en: 'Consume Open-Meteo and build accessibility in from the start.',
        es: 'Consumir Open-Meteo y cuidar la accesibilidad desde el principio.',
      },
      result: {
        en: 'Real data presented so anyone can understand it, keyboard included.',
        es: 'Datos reales presentados para que cualquiera los entienda, también con teclado.',
      },
    },
    metaDescription: {
      en: 'Responsive weather app with autocomplete search, 7-day and hourly forecasts, geolocation and unit switching, built with vanilla JavaScript and Vite.',
      es: 'App del tiempo responsive con búsqueda autocompletada, pronóstico de 7 días y por horas, geolocalización y cambio de unidades. JavaScript y Vite.',
    },
    learned: {
      en: 'How to handle async data, loading and error states, and how to map weather codes to readable UI.',
      es: 'Cómo manejar datos asíncronos, estados de carga y error, y cómo mapear códigos de tiempo a una interfaz legible.',
    },
    services: {
      en: ['Front-end Development', 'API Integration', 'Accessibility'],
      es: ['Desarrollo Front-end', 'Integración de API', 'Accesibilidad'],
    },
    timeline: 'Frontend Mentor',
    tools: ['javascript', 'vite', 'vercel', 'git'],
    cover: '/images/work/weather-app.webp',
    gallery: ['/images/work/weather-app-01.webp', '/images/work/weather-app-02.webp'],
    liveUrl: 'https://weather-app-dimetuuna-gmailcoms-projects.vercel.app',
    repoUrl: 'https://github.com/dimetuuna/weather-app',
    accent: 'sand',
  },
  {
    slug: 'interactive-card-details-form',
    title: 'Interactive Card Details Form',
    year: '2026',
    category: 'real',
    tags: ['HTML', 'CSS', 'JavaScript', 'Forms', 'Accessibility'],
    summary: {
      en: 'A card details form with a live preview that mirrors every keystroke, plus validation tags that explain what is missing and how to fix it.',
      es: 'Un formulario de datos de tarjeta con vista previa en vivo que refleja cada pulsación, con etiquetas de validación que explican qué falta y cómo arreglarlo.',
    },
    metaDescription: {
      en: 'Interactive card details form with a live card preview, 16-digit validation, error tags with examples and keyboard support. Vanilla HTML, CSS and JavaScript.',
      es: 'Formulario de tarjeta con vista previa en vivo, validación de 16 dígitos, etiquetas de error con ejemplos y soporte de teclado. HTML, CSS y JavaScript.',
    },
    learned: {
      en: 'How to keep a caret in place while reformatting an input, scale a component with container query units and group a two-input field under a single error message.',
      es: 'Cómo mantener el cursor en su sitio al reformatear un input, escalar un componente con container query units y agrupar un campo de dos inputs bajo un único mensaje de error.',
    },
    services: {
      en: ['Front-end Development', 'Accessible Forms'],
      es: ['Desarrollo Front-end', 'Formularios Accesibles'],
    },
    timeline: 'Frontend Mentor',
    tools: ['html', 'css', 'javascript', 'github', 'vercel', 'git'],
    cover: '/images/work/interactive-card-details-form.webp',
    gallery: [
      '/images/work/interactive-card-details-form-01.webp',
      '/images/work/interactive-card-details-form-02.webp',
    ],
    liveUrl: 'https://live-preview-panel.vercel.app',
    repoUrl: 'https://github.com/dimetuuna/interactive-card-details-form',
    accent: 'ink',
  },
  {
    slug: 'rock-paper-scissors-game',
    title: 'Rock Paper Scissors',
    year: '2026',
    category: 'exploration',
    tags: ['React', 'Vite', 'Game', 'LocalStorage'],
    summary: {
      en: 'A Rock Paper Scissors game with score persistence and a rules modal, built with React and Vite from a Frontend Mentor challenge.',
      es: 'Un juego de piedra, papel o tijera con puntuación persistente y modal de reglas, hecho con React y Vite a partir de un reto de Frontend Mentor.',
    },
    metaDescription: {
      en: 'Rock Paper Scissors game with score persistence and a rules modal, built with React and Vite from a Frontend Mentor challenge.',
      es: 'Juego de piedra, papel o tijera con puntuación persistente y modal de reglas, hecho con React y Vite a partir de un reto de Frontend Mentor.',
    },
    learned: {
      en: 'How to model game state in React, persist a score with localStorage, and build an accessible modal.',
      es: 'Cómo modelar el estado de un juego en React, persistir una puntuación con localStorage y construir un modal accesible.',
    },
    services: {
      en: ['Front-end Development', 'State Management'],
      es: ['Desarrollo Front-end', 'Gestión de Estado'],
    },
    timeline: 'Frontend Mentor',
    tools: ['react', 'javascript', 'vite', 'vercel', 'git'],
    cover: '/images/work/rock-paper-scissors-game.webp',
    gallery: [
      '/images/work/rock-paper-scissors-game-01.webp',
      '/images/work/rock-paper-scissors-game-02.webp',
    ],
    liveUrl: 'https://rock-paper-scissors-master-peach.vercel.app',
    repoUrl: 'https://github.com/dimetuuna/rock-paper-scissors-game',
    accent: 'cocoa',
  },
  {
    slug: 'intro-section',
    title: 'Intro Section',
    year: '2024',
    category: 'exploration',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    summary: {
      en: 'A responsive intro section with dropdown navigation for desktop and mobile, semantic HTML, modern CSS and vanilla JavaScript for menus and focus states.',
      es: 'Una sección introductoria responsive con navegación desplegable en escritorio y móvil, HTML semántico, CSS moderno y JavaScript vanilla para menús y estados de foco.',
    },
    metaDescription: {
      en: 'Responsive intro section with desktop and mobile dropdown navigation, semantic HTML, modern CSS and vanilla JavaScript for menus and focus states.',
      es: 'Sección introductoria responsive con navegación desplegable en escritorio y móvil, HTML semántico, CSS moderno y JavaScript para menús y foco.',
    },
    learned: {
      en: 'How to build responsive dropdown navigation with semantic HTML and vanilla JavaScript, managing focus and keyboard.',
      es: 'Cómo construir una navegación desplegable responsive con HTML semántico y JavaScript vanilla, gestionando foco y teclado.',
    },
    services: {
      en: ['Front-end Development', 'Responsive Navigation'],
      es: ['Desarrollo Front-end', 'Navegación Responsive'],
    },
    timeline: 'Frontend Mentor',
    tools: ['html', 'css', 'javascript', 'vercel', 'git'],
    cover: '/images/work/intro-section.webp',
    gallery: ['/images/work/intro-section-01.webp', '/images/work/intro-section-02.webp'],
    liveUrl: 'https://intro-deploy-ten.vercel.app',
    repoUrl: 'https://github.com/dimetuuna/intro-section-dropdown-navigation',
    accent: 'sand',
  },
  {
    slug: 'blog-preview-card',
    title: 'Blog Preview Card',
    year: '2024',
    category: 'exploration',
    tags: ['HTML', 'CSS', 'Accessible', 'Responsive'],
    summary: {
      en: 'A responsive blog preview card with semantic HTML, modern CSS, hover/focus states, fluid typography and accessible markup.',
      es: 'Una tarjeta de vista previa de blog responsive con HTML semántico, CSS moderno, estados hover/focus, tipografía fluida y marcado accesible.',
    },
    metaDescription: {
      en: 'Responsive blog preview card with semantic HTML, modern CSS, hover and focus states, fluid typography and accessible markup.',
      es: 'Tarjeta de vista previa de blog responsive con HTML semántico, CSS moderno, estados hover y focus, tipografía fluida y marcado accesible.',
    },
    learned: {
      en: 'How to refine spacing, typography and hover/focus states on a small component until it feels finished.',
      es: 'Cómo refinar espaciado, tipografía y estados hover/focus en un componente pequeño hasta que se sienta terminado.',
    },
    services: {
      en: ['Front-end Development', 'Accessible Markup'],
      es: ['Desarrollo Front-end', 'Marcado Accesible'],
    },
    timeline: 'Frontend Mentor',
    tools: ['html', 'css', 'netlify', 'git'],
    cover: '/images/work/blog-preview-card.webp',
    gallery: ['/images/work/blog-preview-card-01.webp', '/images/work/blog-preview-card-02.webp'],
    liveUrl: 'https://blogpreviewcard-dimetuuna.netlify.app/',
    repoUrl: 'https://github.com/dimetuuna/blog-preview-card',
    accent: 'clay',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
