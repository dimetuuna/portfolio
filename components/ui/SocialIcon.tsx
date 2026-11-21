'use client';

import { EnvelopeSimple, GithubLogo } from '@phosphor-icons/react';
import type { SocialLink } from '@/content/site';

const icons = {
  github: GithubLogo,
  email: EnvelopeSimple,
};

export function SocialIcon({ name, size = 18, className }: { name: SocialLink['icon']; size?: number; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" size={size} weight="regular" className={className} />;
}
