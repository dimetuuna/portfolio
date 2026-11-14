export interface SocialLink {
  label: string;
  href: string;
  icon: 'dribbble' | 'instagram' | 'linkedin' | 'behance';
}

export const site = {
  firstName: 'Alex',
  lastName: 'Rivera',
  fullName: 'Alex Rivera',
  email: 'hello@alexrivera.design',
  location: 'Barcelona, Spain',
  years: '9+',
  url: 'https://alexrivera.design',
  socials: [
    { label: 'Dribbble', href: 'https://dribbble.com/', icon: 'dribbble' },
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
    { label: 'Behance', href: 'https://behance.net/', icon: 'behance' },
  ] satisfies SocialLink[],
} as const;
