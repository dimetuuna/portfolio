'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { switchLocalePath } from '@/lib/i18n';

export function LocaleToggle({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();
  const target: Locale = locale === 'en' ? 'es' : 'en';
  const label = target.toUpperCase();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && window.location.hash) {
      event.preventDefault();
      router.push(switchLocalePath(pathname, target, window.location.hash));
    }
  };

  return (
    <Link
      href={switchLocalePath(pathname, target)}
      aria-label={`${dictionary.common.localeLabel}: ${label}`}
      onClick={handleClick}
      className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper/70 text-[12px] font-semibold text-ink transition-colors hover:text-ink/80"
    >
      {label}
    </Link>
  );
}
