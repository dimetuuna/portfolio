import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { isLocale } from '@/lib/i18n';
import { Nav } from '@/components/layout/Nav';
import { Hero } from '@/components/hero/Hero';
import { WorkSection } from '@/components/work/WorkSection';
import { ServicesSection } from '@/components/services/ServicesSection';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { StackSection } from '@/components/stack/StackSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { Footer } from '@/components/contact/Footer';
import { PersonJsonLd } from '@/components/seo/JsonLd';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dictionary = getDictionary(raw);
  const hasPortrait = existsSync(join(process.cwd(), 'public/videos/portrait.mp4'));

  return (
    <>
      <Nav locale={raw} dictionary={dictionary} />
      <main id="main" tabIndex={-1}>
        <Hero locale={raw} dictionary={dictionary} hasPortrait={hasPortrait} />
        <WorkSection locale={raw} dictionary={dictionary} />
        <ServicesSection dictionary={dictionary} />
        <ExperienceSection locale={raw} dictionary={dictionary} />
        <StackSection locale={raw} dictionary={dictionary} />
        <ContactSection locale={raw} dictionary={dictionary} />
      </main>
      <Footer dictionary={dictionary} />
      <PersonJsonLd locale={raw} />
    </>
  );
}
