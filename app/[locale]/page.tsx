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
import { ContactSection } from '@/components/contact/ContactSection';
import { Footer } from '@/components/contact/Footer';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dictionary = getDictionary(raw);
  const hasPortrait = existsSync(join(process.cwd(), 'public/images/portrait.webp'));

  return (
    <>
      <Nav locale={raw} dictionary={dictionary} />
      <main id="main" tabIndex={-1}>
        <Hero locale={raw} dictionary={dictionary} hasPortrait={hasPortrait} />
        <WorkSection locale={raw} dictionary={dictionary} />
        <ServicesSection locale={raw} dictionary={dictionary} />
        <ExperienceSection locale={raw} dictionary={dictionary} />
        <ContactSection locale={raw} dictionary={dictionary} />
      </main>
      <Footer locale={raw} dictionary={dictionary} />
    </>
  );
}
