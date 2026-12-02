import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

/**
 * Este app tiene dos root layouts (`(redirect)` y `[locale]`), asi que no hay
 * un layout unico del que colgar el 404. `global-not-found` sustituye la
 * renderizacion por completo y devuelve el HTML directo, que es lo que GitHub
 * Pages sirve como `404.html` en cualquier ruta desconocida.
 */
export const metadata: Metadata = {
  title: 'Page not found — Pablo Bermejo',
  description: 'This page does not exist.',
  robots: { index: false, follow: false },
};

const themeScript = `try {
  var stored = localStorage.getItem('theme');
  var dark = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  if (dark) document.documentElement.classList.add('dark');
} catch (error) {}`;

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          :root {
            --font-inter-tight: ui-sans-serif, system-ui, sans-serif;
          }
          html,
          body {
            height: auto;
            overflow: auto !important;
          }
        `}</style>
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <main
          id="main"
          tabIndex={-1}
          className="grid min-h-screen place-items-center bg-paper p-8 text-center"
        >
          <div>
            <p className="eyebrow text-muted">404</p>
            <h1 className="mt-4 font-display text-5xl font-semibold">Page not found</h1>
            <p className="mt-3 text-muted">
              The page you are looking for does not exist or has moved.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <Link className="underline" href="/en/">
                Back to the portfolio
              </Link>
              <Link className="text-muted underline" href="/es/" hrefLang="es">
                Ver en español
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
