'use client';

import { AdaptiveImage } from '@/components/ui/AdaptiveImage';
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
  const fallback = <Monogram name={name} />;

  return (
    <div
      data-reveal
      data-motion="css"
      className={cn('portrait-reveal relative h-full w-full', className)}
    >
      {hasAsset ? (
        <AdaptiveImage
          src={src}
          alt={`Portrait of ${name}`}
          fill
          sizes="(max-width: 1024px) 82vw, 40vw"
          priority
          fetchPriority="high"
          className="object-contain object-bottom grayscale"
          fallback={fallback}
        />
      ) : (
        fallback
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_76%_72%_at_50%_36%,transparent_54%,#FDFDFD_100%)]"
      />
    </div>
  );
}
