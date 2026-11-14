'use client';

import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { Magnetic } from '@/components/motion/Magnetic';
import { Portrait } from './Portrait';

function HeroName() {
  const parts = [site.firstName, site.lastName];

  return (
    <h1
      aria-label={site.fullName}
      className="relative z-30 whitespace-nowrap text-center font-display text-[clamp(2.5rem,10vw,10rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.03em]"
    >
      {parts.map((part, index) => (
        <span
          key={part}
          aria-hidden="true"
          className={`inline-block overflow-hidden align-bottom ${index === 0 ? 'mr-[0.12em]' : ''}`}
        >
          <span
            data-reveal
            className={`hero-word inline-block ${
              index === 0 ? 'text-outline' : 'text-ink hero-word-2'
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
  return (
    <section
      id="hero"
      data-locale={locale}
      className="relative flex min-h-[920px] flex-col overflow-hidden px-5 pb-8 pt-12 sm:px-8 lg:min-h-[calc(100dvh-190px)] lg:px-12"
    >
      <HeroName />

      <div className="relative z-20 mx-auto mt-3 h-[420px] w-[82%] max-w-[430px] sm:h-[500px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[88%] lg:w-[48%] lg:max-w-[580px] lg:-translate-x-1/2">
        <Portrait name={site.fullName} src="/images/portrait.webp" hasAsset={hasPortrait} />
      </div>

      <div className="relative z-40 mt-auto flex flex-col gap-10 pt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-24">
        <div className="max-w-[340px]">
          <p className="text-2xl font-semibold text-ink">{dictionary.hero.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{dictionary.hero.tagline}</p>
          <Magnetic className="mt-6">
            <ArrowButton href="#contact" variant="dark">
              {dictionary.hero.cta}
            </ArrowButton>
          </Magnetic>
        </div>

        <div
          role="group"
          aria-label={dictionary.hero.socialsLabel}
          className="grid max-w-[430px] grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-col lg:items-end"
        >
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink shadow-[0_6px_18px_-14px_rgba(0,0,0,0.4)] transition-colors hover:border-ink/30"
            >
              <SocialIcon name={social.icon} size={16} />
              <span>{social.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
