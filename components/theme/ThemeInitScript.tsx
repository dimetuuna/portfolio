'use client';

// Anti-FOUC theme script. Rendered as an executable <script> during SSR (runs
// before paint). On the client we mark it as a data block (type="application/json")
// so React 19 does not warn about a <script> created on the client; the script
// has already executed during SSR. suppressHydrationWarning covers the type diff.
export function ThemeInitScript() {
  const isClient = typeof window !== 'undefined';
  return (
    <script
      suppressHydrationWarning
      type={isClient ? 'application/json' : undefined}
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`,
      }}
    />
  );
}