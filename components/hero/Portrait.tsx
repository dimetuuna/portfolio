'use client';

import { useEffect, useRef, useState } from 'react';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (query.matches) {
        video.pause();
      } else {
        const played = video.play();
        if (played && typeof played.catch === 'function') void played.catch(() => {});
      }
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [hasAsset, failed]);

  return (
    <div
      data-reveal
      data-motion="css"
      className={cn('portrait-reveal relative h-full w-full', className)}
    >
      {hasAsset && !failed ? (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`Portrait of ${name}`}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full rounded-xl bg-ink object-cover grayscale"
        />
      ) : (
        fallback
      )}
    </div>
  );
}
