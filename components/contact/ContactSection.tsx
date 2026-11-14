import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { StatusPill } from '@/components/ui/StatusPill';
import { SplitText } from '@/components/motion/SplitText';
import { Magnetic } from '@/components/motion/Magnetic';

export function ContactSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section
      id="contact"
      data-locale={locale}
      className="relative scroll-mt-0 overflow-hidden bg-[#d9d8d5] px-5 pb-16 pt-24 text-center sm:px-8 lg:px-12 lg:pt-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-[28%] h-[380px] w-[560px] rounded-full bg-white/75 blur-[70px]" />
        <div className="absolute -right-16 top-[8%] h-[300px] w-[460px] rounded-full bg-[#b6b4b0]/75 blur-[60px]" />
        <div className="absolute bottom-[-10%] left-[28%] h-[300px] w-[620px] rounded-full bg-white/65 blur-[70px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center">
        <StatusPill label={dictionary.status.available} />

        <SplitText
          as="h2"
          text={dictionary.contact.heading}
          className="mt-7 max-w-[820px] font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.055em] text-ink"
        />

        <p className="mt-6 max-w-[560px] text-sm leading-relaxed text-ink/75 sm:text-base">
          {dictionary.contact.body}
        </p>

        <Magnetic className="mt-8">
          <ArrowButton href={`mailto:${site.email}`} variant="dark">
            {dictionary.contact.cta}
          </ArrowButton>
        </Magnetic>
      </div>
    </section>
  );
}
