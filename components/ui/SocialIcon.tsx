'use client';

import { EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import type { SocialLink } from '@/content/site';

const icons = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
  email: EnvelopeSimple,
};

// Freelancer mark (worldvectorlogo), monochrome to match the footer icons
function FreelancerLogo({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-0.23 0 97.266 72.333"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d="M56.897 0l6.624 9.29L97.036 0M22.075 72.333l18.13-17.725-10.912-11.71M54.152 0l-9.69 8.738 16.298.608M16.482 0l3.48 7.133 19.18 1.195M26.75 36.986l14.17-26.434L-.23 8.328M28.4 38.662L41.785 53.04 56.55 38.567l4.582-26.957-17.993-.918" />
    </svg>
  );
}

export function SocialIcon({ name, size = 18, className }: { name: SocialLink['icon']; size?: number; className?: string }) {
  if (name === 'freelancer') return <FreelancerLogo size={size} className={className} />;
  const Icon = icons[name];
  return <Icon aria-hidden="true" size={size} weight="regular" className={className} />;
}
