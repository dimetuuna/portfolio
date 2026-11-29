export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'email';
}

export const site = {
  firstName: 'Pablo',
  lastName: 'Bermejo',
  displayName: 'Pablo Bermejo',
  fullName: 'Pablo Bermejo Pérez',
  email: 'dimetuuna@gmail.com',
  location: 'A Coruña, Galicia',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-dimetuuna.vercel.app',
  github: 'https://github.com/dimetuuna',
  socials: [
    { label: 'GitHub', href: 'https://github.com/dimetuuna', icon: 'github' },
    { label: 'Email', href: 'mailto:dimetuuna@gmail.com', icon: 'email' },
  ] satisfies SocialLink[],
} as const;
