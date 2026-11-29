'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { preferredLocale } from '@/lib/i18n';

export default function LocaleRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${preferredLocale(navigator.language)}`);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Pablo Bermejo</h1>
        <nav aria-label="Language" className="mt-6 flex justify-center gap-6 text-lg">
          <Link className="underline underline-offset-4" href="/en">
            English
          </Link>
          <Link className="underline underline-offset-4" href="/es">
            Español
          </Link>
        </nav>
      </div>
    </main>
  );
}
