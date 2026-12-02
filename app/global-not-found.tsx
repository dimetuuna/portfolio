import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter_Tight } from 'next/font/google';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { ThemeInitScript } from '@/components/theme/ThemeInitScript';
import { ThemeSync } from '@/components/theme/ThemeSync';
import { site } from '@/content/site';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['500', '600', '700', '800', '900'],
});

/**
 * Este app tiene dos root layouts (`(redirect)` y `[locale]`), asi que no hay
 * un layout unico del que colgar el 404. `global-not-found` sustituye la
 * renderizacion por completo y devuelve el HTML directo, que es lo que GitHub
 * Pages sirve como `404.html` en cualquier ruta desconocida.
 *
 * La composicion replica el Hero del home: titular gigante con la primera
 * parte invertida sobre placa negra, linea muted, titular display, parrafo
 * corto, CTA en pila negra y fila de links meta.
 */
export const metadata: Metadata = {
  title: 'Page not found — Pablo Bermejo',
  description: 'This address leads nowhere. Head back to the portfolio.',
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ThemeInitScript />
        <style>{`
          html:not([class]) {
            --font-inter-tight: ui-sans-serif, system-ui, sans-serif;
          }
          html,
          body {
            height: auto !important;
            overflow: auto !important;
          }
        `}</style>
      </head>
      <body>
        <ThemeSync />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto flex min-h-[100dvh] w-full max-w-[1180px] flex-col justify-center px-5 py-12 min-[640px]:px-8 min-[1024px]:px-[120px]"
        >
          <h1
            aria-label="404"
            className="relative z-10 font-display text-[clamp(64px,13vw,10rem)] font-black uppercase leading-[0.85] tracking-[-0.015em]"
          >
            <span aria-hidden="true" className="inline-block align-bottom overflow-hidden">
              <span className="hero-plate mr-[0.06em] inline-block overflow-hidden bg-ink px-[0.08em] py-[0.02em]">
                <span className="hero-word inline-block text-paper">40</span>
              </span>
            </span>
            <span aria-hidden="true" className="inline-block align-bottom overflow-hidden">
              <span className="hero-word hero-word-2 inline-block text-ink">4</span>
            </span>
          </h1>

          <div className="mt-8 max-w-[430px]">
            <p className="text-sm text-ink/60">Nothing here. Yet.</p>
            <p className="mt-1 font-display text-[clamp(2rem,2.6vw,2.9rem)] font-black uppercase leading-[1.05] tracking-[-0.03em] text-ink">
              Page not found
            </p>
            <p className="mt-4 max-w-[34ch] text-base leading-[1.55] text-ink/75">
              The address you followed leads nowhere. It may have been renamed, or the link
              that brought you here was mistyped.
            </p>

            <ArrowButton
              href="/en/"
              internal
              variant="dark"
              animated={false}
              className="mt-6 w-full justify-between px-5 py-3.5 text-base"
            >
              Back to the portfolio
            </ArrowButton>

            <div className="mt-5 flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/60">
              <Link
                href="/es/"
                hrefLang="es"
                className="inline-flex min-h-11 min-w-11 items-center gap-1 px-1 transition-colors hover:text-ink hover:underline"
              >
                Ver en español
              </Link>
              <span className="text-ink/30">·</span>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 transition-colors hover:text-ink hover:underline"
              >
                GitHub
                <span aria-hidden="true" className="text-[0.85em]">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
