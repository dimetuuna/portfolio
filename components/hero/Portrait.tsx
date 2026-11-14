'use client';

import { motion } from 'motion/react';
import { AdaptiveImage } from '@/components/ui/AdaptiveImage';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { EASE_OUT } from '@/lib/motion';
import { cn } from '@/lib/cn';

function Monogram({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      data-testid="portrait-fallback"
      role="img"
      aria-label={`Portrait of ${name}`}
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-t-[42%] bg-[radial-gradient(circle_at_50%_35%,#ddd9d5_0%,#b9b6b2_45%,#8f8c88_100%)]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 520"
        className="absolute inset-x-0 bottom-0 h-[78%] w-full text-[#7d7a76]"
      >
        <circle cx="200" cy="155" r="92" fill="currentColor" opacity="0.55" />
        <path
          d="M40 520c8-142 72-214 160-214s152 72 160 214H40Z"
          fill="currentColor"
          opacity="0.55"
        />
      </svg>
      <span
        aria-hidden="true"
        className="relative z-10 font-display text-[clamp(3rem,7vw,5.5rem)] font-bold tracking-[-0.05em] text-paper/80"
      >
        {initials}
      </span>
    </div>
  );
}

export function Portrait({
  name,
  src,
  hasAsset,
  className,
}: {
  name: string;
  src: string;
  hasAsset: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const fallback = <Monogram name={name} />;

  const content = hasAsset ? (
    <AdaptiveImage
      src={src}
      alt={`Portrait of ${name}`}
      fill
      sizes="(max-width: 1024px) 82vw, 40vw"
      priority
      className="object-contain object-bottom grayscale"
      fallback={fallback}
    />
  ) : (
    fallback
  );

  return (
    <motion.div
      data-reveal
      data-motion={reduced ? 'static' : 'animated'}
      className={cn('relative h-full w-full', className)}
      initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)', scale: 1.06 }}
      animate={reduced ? undefined : { clipPath: 'inset(0% 0 0 0)', scale: 1 }}
      transition={reduced ? undefined : { duration: 1.2, ease: EASE_OUT, delay: 0.25 }}
    >
      {content}
    </motion.div>
  );
}
