'use client';

import { usePathname } from 'next/navigation';

/**
 * El 404 se sirve como un unico archivo para todo el sitio, asi que el idioma
 * lo decide la ruta. Next reescribe el <title> al hidratar, asi que tiene que
 * ser un Client Component el que lo fija: el script del head solo prepara el
 * valor inicial para el primer paint.
 */
export function LocaleTitle({ titles }: { titles: { en: string; es: string } }) {
  const pathname = usePathname();
  const locale = pathname?.split('/')[1] === 'es' ? 'es' : 'en';

  return <title suppressHydrationWarning>{titles[locale]}</title>;
}
