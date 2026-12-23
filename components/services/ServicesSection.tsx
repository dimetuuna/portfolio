import type { Dictionary } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { Reveal } from '@/components/motion/Reveal';

export function ServicesSection({ dictionary }: { dictionary: Dictionary }) {
  const { services } = dictionary;

  return (
    <section
      id="services"
      className="scroll-mt-[80px] px-5 py-20 min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px] lg:py-28"
    >
      <div className="mx-auto max-w-[1180px] min-[1024px]:max-w-none">
        <SectionHeading eyebrow={services.eyebrow} ghost={services.ghost} right={services.note} />

        <div className="mt-12 grid gap-12 min-[920px]:grid-cols-[0.72fr_1.28fr] min-[920px]:gap-20">
          <div className="min-[920px]:sticky min-[920px]:top-24 min-[920px]:self-start">
            <p className="max-w-full text-base leading-relaxed text-muted min-[920px]:max-w-[380px]">
              {services.intro}
            </p>
            <p className="mt-6 max-w-full text-base leading-relaxed text-ink min-[920px]:max-w-[380px]">
              {services.closing}
            </p>
            <ArrowButton href="#contact" variant="dark" className="mt-6 px-5 py-3.5 text-base">
              {services.cta}
            </ArrowButton>
          </div>

          <div>
            {services.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className={index === 0 ? 'pb-7' : 'border-t border-line py-7'}>
                  <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium uppercase leading-[1.1] tracking-[-0.03em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
