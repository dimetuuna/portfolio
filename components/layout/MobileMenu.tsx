'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { List, X } from '@phosphor-icons/react';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { useScrollRoot } from './ScrollRoot';
import { LocaleSwitch } from './LocaleSwitch';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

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
        className="group relative inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-paper text-ink min-[920px]:hidden"
      >
        <List aria-hidden="true" size={20} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[10px] text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {dictionary.nav.menu}
        </span>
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
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  aria-label={dictionary.nav.close}
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-ink cursor-pointer"
                >
                  <X aria-hidden="true" size={20} />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-10 pt-10">
                <div className="flex flex-col items-start gap-6">
                  <NavLinks
                    dictionary={dictionary}
                    variant="stacked"
                    stagger
                    onNavigate={() => setOpen(false)}
                  />
                  <ThemeToggle dictionary={dictionary} />
                  <LocaleSwitch
                    locale={locale}
                    dictionary={dictionary}
                    onNavigate={() => setOpen(false)}
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}






