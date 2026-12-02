import { spokenLanguages, stackGroups } from '@/content/stack';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function StackSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section id="toolkit" className="scroll-mt-[80px] px-5 py-20 min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px] lg:py-28">
      <div className="mx-auto max-w-[1180px] min-[1024px]:max-w-none">
        <SectionHeading
          eyebrow={dictionary.stack.eyebrow}
          ghost={dictionary.stack.ghost}
          right={dictionary.stack.note}
        />

        <div className="mt-12 grid gap-12 min-[920px]:grid-cols-[0.72fr_1.28fr] min-[920px]:gap-20">
          <div className="min-[920px]:sticky min-[920px]:top-24 min-[920px]:self-start">
            <p className="max-w-full text-sm leading-relaxed text-muted min-[920px]:max-w-[380px]">
              {dictionary.stack.intro}
            </p>

            <div className="mt-10 max-w-full min-[920px]:max-w-[380px]">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                {dictionary.stack.spoken}
              </h3>
              <dl className="mt-3 border-t border-line">
                {spokenLanguages.map((language) => (
                  <div
                    key={language.id}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                  >
                    <dt className="text-sm font-medium text-ink">{language.name[locale]}</dt>
                    <dd className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {language.level[locale]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div>
            {stackGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.04}>
                <div className={index === 0 ? 'pb-7' : 'border-t border-line py-7'}>
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted">
                    {group.label[locale]}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-display text-[clamp(1.65rem,3vw,2.6rem)] font-medium uppercase leading-[1.1] tracking-[-0.035em] text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}






