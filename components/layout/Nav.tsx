'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { site } from '@/content/site';
import { StatusPill } from '@/components/ui/StatusPill';
import { useScrollRoot } from './ScrollRoot';
import { LocaleSwitch } from './LocaleSwitch';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function Nav({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const scrollRef = useScrollRoot();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    const onScroll = () => {
      setScrolled(element.scrollTop > 24);
      const experience = document.getElementById('experience');
      if (!experience) return;
      const navHeight = 80;
      const rect = experience.getBoundingClientRect();
      setOverDark(rect.top <= navHeight && rect.bottom > navHeight);
    };
    onScroll();
    element.addEventListener('scroll', onScroll, { passive: true });
    return () => element.removeEventListener('scroll', onScroll);
  }, [scrollRef]);

  return (
    <nav
      aria-label={dictionary.nav.navLabel}
      data-scrolled={scrolled}
      data-over-dark={overDark}
      data-hydrated={hydrated}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        overDark
          ? 'border-b border-white/10 bg-night/95 text-paper backdrop-blur-md'
          : scrolled
            ? 'border-b border-line bg-paper/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-4 sm:px-8 min-[920px]:px-12">
        <StatusPill label={dictionary.status.available} className="max-sm:hidden" />
        <span className="font-display text-sm font-semibold uppercase tracking-[-0.03em] sm:hidden">
          {site.fullName}
        </span>
        <div className="hidden min-[920px]:block">
          <NavLinks dictionary={dictionary} tone={overDark ? 'dark' : 'light'} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <LocaleSwitch locale={locale} dictionary={dictionary} />
          </div>
          <MobileMenu locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </nav>
  );
}
