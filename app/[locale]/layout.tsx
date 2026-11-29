import { Inter_Tight } from 'next/font/google';
import { getDictionary } from '@/content/dictionaries';
import { site } from '@/content/site';
import { isLocale, locales } from '@/lib/i18n';
import { SiteShell } from '@/components/layout/SiteShell';
import { ThemeSync } from '@/components/theme/ThemeSync';
import { ThemeInitScript } from '@/components/theme/ThemeInitScript';
import { JsonLd } from '@/components/seo/JsonLd';
import '../globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['500', '600', '700', '800', '900'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return { title: 'Page not found' };
  const dictionary = getDictionary(raw);
  return {
    metadataBase: new URL(site.url),
    title: { default: dictionary.meta.title, template: `%s — ${site.fullName}` },
    description: dictionary.meta.description,
    alternates: {
      canonical: `/${raw}`,
      languages: { en: '/en', es: '/es', 'x-default': '/en' },
    },
    openGraph: { type: 'website' as const, locale: raw, url: `/${raw}`, siteName: site.fullName },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  // Un locale inválido no rompe el layout: la página llama a notFound() y
  // el boundary se renderiza dentro del marco. El idioma cae a inglés.
  const locale = isLocale(raw) ? raw : 'en';
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale} className={interTight.variable} suppressHydrationWarning>
      <head>
        <ThemeInitScript />
      </head>
      <body>
        <ThemeSync />
        <a className="skip-link" href="#main">
          {dictionary.common.skipToContent}
        </a>
        <SiteShell scrollLabel={dictionary.common.mainContent}>{children}</SiteShell>
        <JsonLd locale={locale} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
