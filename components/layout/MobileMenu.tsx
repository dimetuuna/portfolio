'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { List, X } from '@phosphor-icons/react';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { site } from '@/content/site';
import { useScrollRoot } from './ScrollRoot';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { StatusPill } from '@/components/ui/StatusPill';
import { LocaleSwitch } from './LocaleSwitch';
import { NavLinks } from './NavLinks';

export function MobileMenu({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useScrollRoot();

  useEffect(() => {
    if (!open) return;
    const root = scrollRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = root?.style.overflow ?? '';
    if (root) root.style.overflow = 'hidden';

    const firstFocusable = panelRef.current?.querySelector<HTMLElement>('a, button');
    firstFocusable?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('disabled'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (root) root.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open, scrollRef]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'mobile-menu' : undefined}
        aria-label={dictionary.nav.menu}
        onClick={() => setOpen(true)}
        className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-ink lg:hidden"
      >
        <List aria-hidden="true" size={20} />
      </button>

      {open
        ? createPortal(
            <div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={dictionary.nav.menu}
              className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-paper px-5 pb-8 pt-5 sm:px-8"
            >
              <div className="flex items-center justify-between gap-3">
                <StatusPill label={dictionary.status.available} />
                <button
                  type="button"
                  aria-label={dictionary.nav.close}
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-ink"
                >
                  <X aria-hidden="true" size={20} />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-10 pt-12">
                <div className="flex flex-col gap-6">
                  <div className="text-2xl font-display uppercase tracking-[-0.04em]">
                    <NavLinks dictionary={dictionary} onNavigate={() => setOpen(false)} />
                  </div>
                  <LocaleSwitch
                    locale={locale}
                    dictionary={dictionary}
                    onNavigate={() => setOpen(false)}
                  />
                </div>

                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-2 gap-2">
                    {site.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm"
                      >
                        <SocialIcon name={social.icon} />
                        {social.label}
                      </a>
                    ))}
                  </div>
                  <ArrowButton href="#contact" onClick={() => setOpen(false)}>
                    {dictionary.nav.talk}
                  </ArrowButton>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
