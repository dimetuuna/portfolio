import { experience } from '@/content/experience';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function ExperienceSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section
      id="experience"
      className="scroll-mt-0 bg-night px-5 py-20 text-paper sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          eyebrow={dictionary.experience.eyebrow}
          ghost={dictionary.experience.ghost}
          right={dictionary.experience.years}
          tone="dark"
        />

        <div className="mt-12">
          {experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.start}`} delay={index * 0.06}>
              <div
                data-testid="experience-row"
                className="grid gap-2 border-b border-white/10 py-6 md:grid-cols-[1.2fr_1fr_auto] md:items-baseline"
              >
                <p className="font-medium text-paper">{item.company}</p>
                <p className="text-sm text-night-muted">{item.role[locale]}</p>
                <p className="text-sm text-night-muted md:text-right">
                  {item.start} – {item.end ?? dictionary.experience.present}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
