'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { site } from '@/content/site';
import { ArrowButton } from '@/components/ui/ArrowButton';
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
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    const onScroll = () => setScrolled(element.scrollTop > 24);
    onScroll();
    element.addEventListener('scroll', onScroll, { passive: true });
    return () => element.removeEventListener('scroll', onScroll);
  }, [scrollRef]);

  return (
    <nav
      aria-label={dictionary.nav.navLabel}
      data-scrolled={scrolled}
      data-hydrated={hydrated}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-paper/80 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12">
        <StatusPill label={dictionary.status.available} className="max-sm:hidden" />
        <span className="font-display text-sm font-semibold uppercase tracking-[-0.03em] sm:hidden">
          {site.fullName}
        </span>
        <div className="hidden lg:block">
          <NavLinks dictionary={dictionary} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <LocaleSwitch locale={locale} dictionary={dictionary} />
          </div>
          <ArrowButton href="#contact" variant="dark" className="hidden sm:inline-flex">
            {dictionary.nav.talk}
          </ArrowButton>
          <MobileMenu locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </nav>
  );
}
