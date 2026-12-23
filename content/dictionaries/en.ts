import type { Dictionary } from './types';

export const en = {
  meta: {
    title: 'Pablo Bermejo — Front-End Developer',
    description:
      'Portfolio of Pablo Bermejo, a front-end developer in A Coruña building fast, accessible, responsive web interfaces with React, TypeScript and modern CSS.',
  },
  nav: {
    work: 'Work',
    experience: 'Experience',
    contact: 'Contact',
    talk: "Let's Talk",
    menu: 'Menu',
    close: 'Close',
    navLabel: 'Primary',
  },
  status: { available: 'Open to new projects' },
  hero: {
    greeting: 'Hi, I’m Pablo.',
    role: 'Front-end Developer',
    tagline: 'Fast, responsive interfaces from design.',
    description:
      'I build fast, clear, accessible websites and interfaces with React, Next.js and TypeScript. Pick your door:',
    cta: 'Email me',
    doors: {
      junior: 'Looking for a junior front-end developer?',
      juniorHint: 'Projects, CV and GitHub',
      business: 'Run a local business?',
      businessHint: 'An essential website, or a fix for yours',
    },
  },
  recruiter: { location: 'A Coruña · Remote/hybrid', cv: 'CV (PDF)' },
  services: {
    eyebrow: 'Services',
    ghost: 'Services',
    note: 'For local businesses.',
    intro:
      'If you run a business in A Coruña or nearby and need a simple website people understand at first glance, I will build it without the fuss.',
    items: [
      {
        title: 'Essential website or landing page',
        body: 'A clear, fast page with what you offer, where you are and how to reach you. Built for mobile and easy to read.',
      },
      {
        title: 'Improve or fix your website',
        body: 'If your site looks bad on mobile, loads slowly or something is broken, I check the problem and tell you what can be fixed before touching anything.',
      },
      {
        title: 'Direct contact, no middlemen',
        body: 'You talk to me from start to finish. Before we begin it is clear what is included, what is not, and how long it would take; no wild promises.',
      },
    ],
    closing: 'Tell me what you need and we will talk it through with no obligation.',
    cta: 'Email me',
  },
  work: {
    eyebrow: 'Work',
    ghost: 'Portfolio',
    viewAll: 'View all on GitHub',
    featured: 'Featured projects',
    practice: 'Practice & components',
    filters: { all: 'All', real: 'Web App', exploration: 'Challenge' },
    types: { real: 'Web App', exploration: 'Challenge' },
    caseStudy: {
      label: 'Case study',
      problem: 'Problem',
      decision: 'Decision',
      result: 'Result',
    },
  },
  experience: {
    eyebrow: 'Experience',
    ghost: 'Experience',
    note: 'From installations to interfaces.',
    work: 'Professional experience',
    education: 'Education',
    intro:
      'Autonomy, attention to detail and incident resolution from my previous trade, now applied to front-end development.',
  },
  stack: {
    eyebrow: 'Toolkit',
    ghost: 'Stack',
    note: 'What I build with.',
    intro:
      'The languages, frameworks and tools behind every project here — from the first layout to the deployed interface.',
    spoken: 'Spoken languages',
  },
  contact: {
    heading: 'Have a project or a junior role in mind?',
    body: "Email me at dimetuuna@gmail.com, tell me what you need, and we'll talk it through with no obligation.",
    cta: 'Contact me',
    emailLabel: 'Email',
    rights: 'All rights reserved.',
  },
  common: {
    back: 'Back',
    livePreview: 'Live Preview',
    code: 'Code',
    contactMe: 'Contact Me',
    nextProject: 'Next Project',
    service: 'Service',
    timeline: 'Context',
    tools: 'Tools',
    learned: 'What I learned',
    skipToContent: 'Skip to content',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist.',
    notFoundCta: 'Back to home',
    localeLabel: 'Language',
    backToTop: 'Back to top',
    backOnTop: 'Back on top',
    playPortrait: 'Play portrait animation',
    pausePortrait: 'Pause portrait animation',
    mainContent: 'Main content',
    theme: 'Theme',
    comingSoon: 'coming soon',
  },
} satisfies Dictionary;
