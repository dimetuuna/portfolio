import { services } from '@/content/services';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { ServiceAccordion } from './ServiceAccordion';

export function ServicesSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section id="service" className="scroll-mt-0 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow={dictionary.services.eyebrow}
            ghost={dictionary.services.ghost}
            right={dictionary.services.hint}
          />
        </Reveal>
        <ServiceAccordion services={services} locale={locale} dictionary={dictionary} />
      </div>
    </section>
  );
}
