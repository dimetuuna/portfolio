export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    work: string;
    experience: string;
    contact: string;
    talk: string;
    menu: string;
    close: string;
    navLabel: string;
  };
  status: { available: string };
  hero: {
    greeting: string;
    role: string;
    tagline: string;
    description: string;
    cta: string;
    doors: { junior: string; juniorHint: string; business: string; businessHint: string };
  };
  services: {
    eyebrow: string;
    ghost: string;
    note: string;
    intro: string;
    items: { title: string; body: string }[];
    closing: string;
    cta: string;
  };
  recruiter: { location: string; cv: string };
  work: {
    eyebrow: string;
    ghost: string;
    viewAll: string;
    featured: string;
    practice: string;
    filters: { all: string; real: string; exploration: string };
    types: { real: string; exploration: string };
    caseStudy: { label: string; problem: string; decision: string; result: string };
  };
  experience: {
    eyebrow: string;
    ghost: string;
    note: string;
    work: string;
    education: string;
    intro: string;
  };
  stack: {
    eyebrow: string;
    ghost: string;
    note: string;
    intro: string;
    spoken: string;
  };
  contact: {
    heading: string;
    body: string;
    cta: string;
    emailLabel: string;
    rights: string;
  };
  common: {
    back: string;
    livePreview: string;
    code: string;
    contactMe: string;
    nextProject: string;
    service: string;
    timeline: string;
    tools: string;
    learned: string;
    skipToContent: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
    localeLabel: string;
    backToTop: string;
    backOnTop: string;
    playPortrait: string;
    pausePortrait: string;
    mainContent: string;
    theme: string;
    comingSoon: string;
  };
}
