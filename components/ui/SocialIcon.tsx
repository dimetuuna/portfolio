'use client';

import {
  BehanceLogo,
  DribbbleLogo,
  InstagramLogo,
  LinkedinLogo,
} from '@phosphor-icons/react';
import type { SocialLink } from '@/content/site';

const icons = {
  dribbble: DribbbleLogo,
  instagram: InstagramLogo,
  linkedin: LinkedinLogo,
  behance: BehanceLogo,
};

export function SocialIcon({ name, size = 18 }: { name: SocialLink['icon']; size?: number }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" size={size} weight="regular" />;
}
