import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { locales } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale, rest: ['404'] }));
}

export default function CatchAll() {
  notFound();
}
