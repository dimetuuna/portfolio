'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { switchLocalePath } from '@/lib/i18n';
import { cn } from '@/lib/cn';

const options = [
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
] as const;

export function LocaleSwitch({
  locale,
  dictionary,
  onNavigate,
}: {
  locale: Locale;
  dictionary: Dictionary;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, target: Locale) => {
    onNavigate?.();
    if (typeof window !== 'undefined' && window.location.hash) {
      event.preventDefault();
      router.push(switchLocalePath(pathname, target, window.location.hash));
    }
  };

  return (
    <div
      role="group"
      aria-label={dictionary.common.localeLabel}
      className="group relative inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-paper/70 px-2.5 py-1 text-[12px] font-semibold"
    >
      {options.map((option, index) => {
        const active = option.code === locale;
        return (
          <span key={option.code} className="inline-flex items-center">
            {index > 0 ? (
              <span aria-hidden="true" className="px-0.5 text-muted">
                /
              </span>
            ) : null}
            <Link
              href={switchLocalePath(pathname, option.code)}
              aria-current={active ? 'page' : undefined}
              onClick={(event) => {
                onNavigate?.();
                if (!active) handleClick(event, option.code);
              }}
              className={cn(
                'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2',
                active ? 'text-ink' : 'text-ink/70 hover:text-ink',
              )}
            >
              {option.label}
            </Link>
          </span>
        );
      })}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[10px] text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {dictionary.common.localeLabel}
      </span>
    </div>
  );
}
