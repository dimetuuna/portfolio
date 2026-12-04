'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import { withBasePath } from '@/lib/basePath';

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
  labels,
}: {
  name: string;
  src: string;
  hasAsset: boolean;
  className?: string;
  labels: { play: string; pause: string };
}) {
  const fallback = <Monogram name={name} />;
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      const started = video.play();
      if (started && typeof started.then === 'function') {
        started.then(() => setPlaying(true)).catch(() => {});
      } else {
        setPlaying(!video.paused);
      }
    };

    play();

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) play();
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [hasAsset, failed]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      const started = video.play();
      if (started && typeof started.catch === 'function') void started.catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <div
      data-reveal
      data-motion="css"
      className={cn('portrait-reveal group relative h-full w-full', className)}
    >
      {hasAsset && !failed ? (
        <>
          <video
            ref={videoRef}
            src={withBasePath(src)}
            poster={withBasePath('/images/portrait-poster.webp')}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={`Portrait of ${name}`}
            onError={() => setFailed(true)}
            onPlay={() => setPlaying(true)}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full scale-[1.15] rounded-xl bg-ink object-cover grayscale"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? labels.pause : labels.play}
            className="absolute bottom-3 right-3 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-paper/90 text-ink transition-colors hover:bg-paper"
          >
            {playing ? (
              <Pause aria-hidden="true" size={14} weight="fill" />
            ) : (
              <Play aria-hidden="true" size={14} weight="fill" />
            )}
          </button>
        </>
      ) : (
        fallback
      )}
    </div>
  );
}
