import { education, workExperience, type ExperienceItem } from '@/content/experience';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

function range(item: ExperienceItem) {
  return item.start === item.end ? item.start : `${item.start} – ${item.end}`;
}

function ExperienceRow({
  item,
  locale,
  testId,
}: {
  item: ExperienceItem;
  locale: Locale;
  testId: string;
}) {
  return (
    <div
      data-testid={testId}
      className="grid gap-2 border-b border-white/10 py-6 dark:border-ink/10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_6.5rem] md:items-baseline"
    >
      <p className="font-medium text-paper">{item.company}</p>
      <div>
        <p className="text-sm text-night-muted">{item.role[locale]}</p>
        {item.note ? <p className="mt-1 text-xs text-night-muted/80">{item.note[locale]}</p> : null}
      </div>
      <p className="text-sm text-night-muted md:text-right">{range(item)}</p>
    </div>
  );
}

export function ExperienceSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section
      id="experience"
      className="scroll-mt-[80px] bg-night px-5 py-20 text-paper min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px] dark:border-ink/10 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px] min-[1024px]:max-w-none">
        <SectionHeading
          eyebrow={dictionary.experience.eyebrow}
          ghost={dictionary.experience.ghost}
          right={dictionary.experience.note}
          tone="dark"
        />

        <p className="mt-8 max-w-[640px] text-sm leading-relaxed text-night-muted">
          {dictionary.experience.intro}
        </p>

        <div className="mt-10">
          <h3 className="eyebrow text-paper/60">{dictionary.experience.work}</h3>
          <div className="mt-3">
            {workExperience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.04}>
                <ExperienceRow item={item} locale={locale} testId="experience-row" />
              </Reveal>
            ))}
          </div>

          <h3 className="eyebrow mt-12 text-paper/60">{dictionary.experience.education}</h3>
          <div className="mt-3">
            {education.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.04}>
                <ExperienceRow item={item} locale={locale} testId="education-row" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}





