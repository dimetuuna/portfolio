'use client';

import { useLayoutEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Moon, Sun } from '@phosphor-icons/react';
import { cn } from '@/lib/cn';
import type { Dictionary } from '@/content/dictionaries/types';

export function ThemeToggle({ dictionary }: { dictionary: Dictionary }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useLayoutEffect(() => {
    const id = window.setTimeout(() => setDark(document.documentElement.classList.contains('dark')), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const toggle = () => {
    const currentlyDark = document.documentElement.classList.contains('dark');
    const next = !currentlyDark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    document.documentElement.style.colorScheme = next ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dictionary.common.theme}
      className={cn(
        'group relative inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-line bg-paper/70 text-ink transition-colors hover:text-ink/80',
      )}
    >
      {dark ? <Sun aria-hidden="true" size={17} /> : <Moon aria-hidden="true" size={17} />}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[10px] text-paper opacity-0 transition-opacity duration-200 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {dictionary.common.theme}
      </span>
    </button>
  );
}
