import { notFound } from 'next/navigation';
import { locales } from '@/lib/i18n';

export const metadata = { title: 'Page not found' };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale, rest: ['404'] }));
}

export default function CatchAll() {
  notFound();
}
