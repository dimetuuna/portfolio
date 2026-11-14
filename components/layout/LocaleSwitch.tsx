'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { otherLocale, switchLocalePath } from '@/lib/i18n';
import { cn } from '@/lib/cn';

export function LocaleSwitch({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();
  const target = otherLocale(locale);

  return (
    <div
      role="group"
      aria-label={dictionary.common.localeLabel}
      className="inline-flex items-center gap-1 rounded-full border border-line bg-paper/70 px-2.5 py-1.5 text-[11px] font-medium"
    >
      <Link
        href={switchLocalePath(pathname, locale)}
        aria-current={locale === 'en' ? 'page' : undefined}
        className={cn('rounded-full px-1.5 py-0.5', locale === 'en' ? 'text-ink' : 'text-muted hover:text-ink')}
      >
        EN
      </Link>
      <span aria-hidden="true" className="text-line">
        /
      </span>
      <Link
        href={switchLocalePath(pathname, target)}
        aria-current={locale === 'es' ? 'page' : undefined}
        onClick={(event) => {
          if (typeof window !== 'undefined' && window.location.hash) {
            event.preventDefault();
            router.push(switchLocalePath(pathname, target, window.location.hash));
          }
        }}
        className={cn('rounded-full px-1.5 py-0.5', locale === 'es' ? 'text-ink' : 'text-muted hover:text-ink')}
      >
        ES
      </Link>
    </div>
  );
}
