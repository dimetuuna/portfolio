import type { Metadata } from 'next';
import { Inter_Tight } from 'next/font/google';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { LocaleTitle } from '@/components/seo/LocaleTitle';
import { ThemeInitScript } from '@/components/theme/ThemeInitScript';
import { ThemeSync } from '@/components/theme/ThemeSync';
import { getDictionary } from '@/content/dictionaries';
import { site } from '@/content/site';
import { withBasePath } from '@/lib/basePath';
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
  description: 'This address leads nowhere. Head back to the portfolio.',
  robots: { index: false, follow: false },
};

const TITLES = {
  en: 'Page not found — Pablo Bermejo',
  es: 'Página no encontrada — Pablo Bermejo',
} as const;

const COPY = {
  en: {
    hint: 'Nothing here. Yet.',
    body: 'The address you followed leads nowhere. It may have been renamed, or the link that brought you here was mistyped.',
    alt: { label: 'Español', target: 'es', href: '/es/', lang: 'es' },
  },
  es: {
    hint: 'Nada por aquí. Todavía.',
    body: 'La dirección que seguiste no lleva a ningún sitio. Puede que haya cambiado de nombre, o que el enlace que te trajo aquí estuviera mal escrito.',
    alt: { label: 'English', target: 'en', href: '/en/', lang: 'en' },
  },
} as const;

/**
 * GitHub Pages sirve un unico `404.html` para todo el proyecto, asi que el
 * idioma se decide en el cliente: el script del head marca `data-locale` antes
 * del primer paint y el CSS muestra el bloque que toca. Sin JS se ve el
 * ingles, que es el idioma por defecto del sitio.
 */
const localeScript = `(function(){try{
var base=${JSON.stringify(process.env.NEXT_PUBLIC_BASE_PATH ?? '')};
var titles=${JSON.stringify(TITLES)};
var path=window.location.pathname;
if(base&&path.indexOf(base)===0)path=path.slice(base.length);
var segment=path.split('/')[1];
var locale=segment==='es'?'es':'en';
var rest=segment==='es'||segment==='en'?path.slice(locale.length+1):path;
var root=document.documentElement;
root.setAttribute('data-locale',locale);
root.setAttribute('lang',locale);
var apply=function(){
  document.title=titles[locale];
  var links=document.querySelectorAll('[data-locale-link]');
  for(var i=0;i<links.length;i++){
    links[i].setAttribute('href',base+'/'+links[i].getAttribute('data-locale-link')+rest);
  }
};
apply();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);
}catch(error){}})();`;

function NotFoundBlock({ locale }: { locale: 'en' | 'es' }) {
  const dictionary = getDictionary(locale);
  const copy = COPY[locale];

  return (
    <div data-lang={locale}>
      <h1
        aria-label="404"
        className="relative z-10 font-display text-[clamp(64px,13vw,10rem)] font-black uppercase leading-[0.85] tracking-[-0.015em]"
      >
        <span
          aria-hidden="true"
          className="hero-plate mr-[0.06em] inline-block align-bottom overflow-hidden bg-ink px-[0.08em] py-[0.02em]"
        >
          <span className="hero-word inline-block text-paper">40</span>
        </span>
        <span aria-hidden="true" className="inline-block align-bottom overflow-hidden">
          <span className="hero-word hero-word-2 inline-block text-ink">4</span>
        </span>
      </h1>

      <div className="mt-8 max-w-[430px]">
        <p className="text-sm text-ink/60">{copy.hint}</p>
        <p className="mt-1 font-display text-[clamp(2rem,2.6vw,2.9rem)] font-black uppercase leading-[1.05] tracking-[-0.03em] text-ink">
          {dictionary.common.notFoundTitle}
        </p>
        <p className="mt-4 max-w-[34ch] text-base leading-[1.55] text-ink/75">{copy.body}</p>

        <ArrowButton
          href={`/${locale}/`}
          internal
          variant="dark"
          animated={false}
          className="mt-6 w-full justify-between px-5 py-3.5 text-base"
        >
          {dictionary.common.notFoundCta}
        </ArrowButton>

        <div className="mt-5 flex items-center gap-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/60">
          <a
            href={withBasePath(copy.alt.href)}
            hrefLang={copy.alt.lang}
            data-locale-link={copy.alt.target}
            className="inline-flex min-h-11 min-w-11 items-center gap-1 px-1 transition-colors hover:text-ink hover:underline"
          >
            {copy.alt.label}
          </a>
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
    </div>
  );
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ThemeInitScript />
        <script dangerouslySetInnerHTML={{ __html: localeScript }} />
        <LocaleTitle titles={TITLES} />
        <style>{`
          html:not([class]) {
            --font-inter-tight: ui-sans-serif, system-ui, sans-serif;
          }
          html,
          body {
            height: auto !important;
            overflow: auto !important;
          }
          [data-lang='es'] {
            display: none;
          }
          html[data-locale='es'] [data-lang='es'] {
            display: block;
          }
          html[data-locale='es'] [data-lang='en'] {
            display: none;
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
          <NotFoundBlock locale="en" />
          <NotFoundBlock locale="es" />
        </main>
      </body>
    </html>
  );
}
