'use client';

import { useLayoutEffect, useRef } from 'react';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { withBasePath } from '@/lib/basePath';
import { Portrait } from './Portrait';

function HeroName() {
  const parts = [site.firstName, site.lastName];

  return (
    <h1
      aria-label={site.fullName}
      className="relative z-10 break-words text-left font-display text-[clamp(50px,9vw,9rem)] font-black uppercase leading-[0.85] tracking-[-0.015em] min-[920px]:mb-[50px] min-[920px]:text-center"
    >
      {parts.map((part, index) => (
        <span
          key={part}
          aria-hidden="true"
          className={`inline-block align-bottom ${
            index === 0
              ? 'hero-plate mr-[0.12em] overflow-hidden bg-ink px-[0.08em] py-[0.02em]'
              : 'overflow-hidden'
          }`}
        >
          <span
            data-reveal
            className={`hero-word inline-block ${
              index === 0 ? 'text-paper' : 'text-ink hero-word-2'
            }`}
          >
            {part}
          </span>
          {index < parts.length - 1 ? ' ' : null}
        </span>
      ))}
    </h1>
  );
}

export function Hero({
  locale,
  dictionary,
  hasPortrait,
}: {
  locale: Locale;
  dictionary: Dictionary;
  hasPortrait: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const plate = plateRef.current;
    const copy = copyRef.current;
    if (!row || !plate || !copy) return;
    if (typeof window.matchMedia !== 'function' || typeof ResizeObserver === 'undefined') {
      return;
    }

    const query = window.matchMedia('(min-width: 920px)');
    const update = () => {
      if (!query.matches) {
        copy.style.left = '';
        copy.style.width = '';
        return;
      }
      const rowRect = row.getBoundingClientRect();
      const plateRect = plate.getBoundingClientRect();
      const width = Math.max(240, plateRect.left - rowRect.left - 120);
      copy.style.left = '0px';
      copy.style.width = `${width}px`;
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    observer.observe(plate);
    observer.observe(copy);
    query.addEventListener('change', update);
    void document.fonts?.ready.then(update).catch(() => {});

    return () => {
      observer.disconnect();
      query.removeEventListener('change', update);
    };
  }, [locale]);

  return (
    <section
      id="hero"
      data-locale={locale}
      className="relative flex min-h-[calc(100dvh-77px)] flex-col overflow-hidden px-5 pb-8 pt-10 min-[640px]:px-8 min-[920px]:min-h-[calc(100dvh-80px)] min-[920px]:px-12 min-[920px]:pb-2 min-[920px]:pt-4 min-[1024px]:px-[120px]"
    >
      <div className="relative mx-auto flex w-full max-w-[1180px] flex-1 flex-col min-[1024px]:max-w-none">
        <HeroName />

        <div ref={rowRef} className="relative mt-3 flex flex-1 flex-col items-start gap-8 min-[920px]:mt-0 min-[920px]:block">
          <div className="w-full min-[920px]:absolute min-[920px]:inset-y-0 min-[920px]:left-[300px] min-[920px]:right-0 min-[920px]:w-auto">
            <div ref={plateRef} className="mx-auto aspect-square w-full max-w-[430px] overflow-hidden rounded-xl min-[920px]:absolute min-[920px]:right-0 min-[920px]:top-0 min-[920px]:h-full min-[920px]:w-auto min-[920px]:max-w-none">
              <Portrait
                name={site.fullName}
                src="/videos/portrait.mp4"
                hasAsset={hasPortrait}
                labels={{
                  play: dictionary.common.playPortrait,
                  pause: dictionary.common.pausePortrait,
                }}
              />
            </div>
          </div>

          <div ref={copyRef} className="relative z-40 flex w-full max-w-[430px] flex-col sm:mx-auto min-[920px]:absolute min-[920px]:left-0 min-[920px]:top-1/2 min-[920px]:mx-0 min-[920px]:w-auto min-[920px]:max-w-none min-[920px]:-translate-y-1/2">
            <p className="text-sm text-ink/60">
              {dictionary.hero.greeting}
            </p>
            <p className="mt-1 font-display text-[clamp(2rem,2.6vw,2.9rem)] font-black uppercase leading-[1.05] tracking-[-0.03em] text-ink">
              {dictionary.hero.role}
            </p>
            <p className="mt-4 max-w-[34ch] text-base leading-[1.55] text-ink/75">
              {dictionary.hero.description}
            </p>
            <div className="mt-4 border-t border-line">
              {[
                {
                  href: '#work',
                  label: dictionary.hero.doors.junior,
                  hint: dictionary.hero.doors.juniorHint,
                },
                {
                  href: '#services',
                  label: dictionary.hero.doors.business,
                  hint: dictionary.hero.doors.businessHint,
                },
              ].map((door) => (
                <a
                  key={door.href}
                  href={door.href}
                  className="group flex min-h-11 items-center justify-between gap-4 border-b border-line py-3 transition-colors hover:text-ink"
                >
                  <span>
                    <span className="block text-base font-semibold leading-snug text-ink">
                      {door.label}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink/60">
                      {door.hint}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg text-ink/40 transition-transform duration-200 ease-out group-hover:translate-y-0.5 group-hover:text-ink"
                  >
                    ↓
                  </span>
                </a>
              ))}
            </div>
            <ArrowButton
              href="#contact"
              variant="dark"
              className="mt-6 w-full justify-between px-5 py-3.5 text-base"
              animated={false}
            >
              {dictionary.hero.cta}
            </ArrowButton>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/60">
              <span className="inline-flex min-h-11 items-center">
                {dictionary.recruiter.location}
              </span>
              <span aria-hidden="true" className="text-ink/30">·</span>
              <a
                href={withBasePath(site.cv)}
                download
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 transition-colors hover:text-ink hover:underline"
              >
                {dictionary.recruiter.cv}
                <span aria-hidden="true" className="text-[0.85em]">
                  ↓
                </span>
              </a>
              <span aria-hidden="true" className="text-ink/30">·</span>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 transition-colors hover:text-ink hover:underline"
              >
                GitHub
                <span aria-hidden="true" className="text-[0.85em]">
                  ↗
                </span>
              </a>
              <span aria-hidden="true" className="text-ink/30">·</span>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 transition-colors hover:text-ink hover:underline"
              >
                LinkedIn
                <span aria-hidden="true" className="text-[0.85em]">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
