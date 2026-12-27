export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email' | 'freelancer';
}

export const site = {
  firstName: 'Pablo',
  lastName: 'Bermejo',
  displayName: 'Pablo Bermejo',
  fullName: 'Pablo Bermejo Pérez',
  email: 'dimetuuna@gmail.com',
  location: 'A Coruña, Galicia',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dimetuuna.github.io/portfolio',
  github: 'https://github.com/dimetuuna',
  linkedin: 'https://www.linkedin.com/in/dimetuuna',
  cv: '/cv-pablo-bermejo-perez.pdf',
  freelancer: 'https://www.freelancer.com/u/fb552eee3214ad5',
  socials: [
    { label: 'GitHub', href: 'https://github.com/dimetuuna', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dimetuuna', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:dimetuuna@gmail.com', icon: 'email' },
    {
      label: 'Freelancer',
      href: 'https://www.freelancer.com/u/fb552eee3214ad5',
      icon: 'freelancer',
    },
  ] satisfies SocialLink[],
} as const;
