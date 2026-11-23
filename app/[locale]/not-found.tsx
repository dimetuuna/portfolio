'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { isLocale } from '@/lib/i18n';

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const raw = params?.locale ?? 'en';
  const locale = isLocale(raw) ? raw : 'en';
  const dictionary = getDictionary(locale);

  return (
    <main
      id="main"
      tabIndex={-1}
      className="grid min-h-[80dvh] place-items-center bg-paper p-8 text-center"
    >
      <div>
        <p className="eyebrow text-muted">404</p>
        <h1 className="mt-4 font-display text-5xl font-semibold">{dictionary.common.notFoundTitle}</h1>
        <p className="mt-3 text-muted">{dictionary.common.notFoundBody}</p>
        <Link className="mt-8 inline-flex underline" href={`/${locale}`}>
          {dictionary.common.notFoundCta}
        </Link>
      </div>
    </main>
  );
}
