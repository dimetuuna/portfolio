import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { site } from '@/content/site';
import { Nav } from '@/components/layout/Nav';
import { isLocale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dictionary = getDictionary(raw);

  return (
    <>
      <Nav locale={raw} dictionary={dictionary} />
      <main id="main" tabIndex={-1}>
        <h1>{site.fullName}</h1>
        <p>{dictionary.hero.role}</p>
      </main>
    </>
  );
}
