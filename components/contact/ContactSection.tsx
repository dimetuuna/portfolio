import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { SplitText } from '@/components/motion/SplitText';
import { Magnetic } from '@/components/motion/Magnetic';
import { ScrollPulse } from '@/components/motion/ScrollPulse';
import { withBasePath } from '@/lib/basePath';

export function ContactSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <section
      id="contact"
      data-locale={locale}
      className="relative scroll-mt-[80px] overflow-hidden bg-[#d9d8d5] px-5 pb-16 pt-24 text-center min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px] dark:bg-panel lg:pt-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden dark:opacity-40">
        <div className="absolute -left-24 top-[28%] h-[380px] w-[560px] rounded-full bg-white/75 blur-[70px] dark:bg-white/10" />
        <div className="absolute -right-16 top-[8%] h-[300px] w-[460px] rounded-full bg-[#b6b4b0]/75 blur-[60px] dark:bg-white/5" />
        <div className="absolute bottom-[-10%] left-[28%] h-[300px] w-[620px] rounded-full bg-white/65 blur-[70px] dark:bg-white/8" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-transparent dark:from-[#0a0909]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center">
        <SplitText
          as="h2"
          text={dictionary.contact.heading}
          className="max-w-[820px] font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.055em] text-ink"
        />

        <p className="mt-7 max-w-[560px] text-base leading-relaxed text-ink/75 sm:text-lg">
          {dictionary.contact.body}
        </p>

        <ScrollPulse className="mt-10 reveal">
          <Magnetic>
            <ArrowButton href={`mailto:${site.email}`} variant="dark" className="cta-standout px-7 py-3.5 text-base">
              {dictionary.contact.cta}
            </ArrowButton>
          </Magnetic>
        </ScrollPulse>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 text-sm text-ink/60">
          <span className="inline-flex min-h-11 items-center px-1">
            {dictionary.recruiter.location}
          </span>
          <span aria-hidden="true" className="text-ink/30">·</span>
          <a
            href={withBasePath(site.cv)}
            download
            className="inline-flex min-h-11 items-center px-1 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
          >
            {dictionary.recruiter.cv}
          </a>
          <span aria-hidden="true" className="text-ink/30">·</span>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center px-1 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="text-ink/30">·</span>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center px-1 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <span aria-hidden="true" className="text-ink/30">·</span>
          <a
            href={site.freelancer}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center px-1 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
          >
            Freelancer
          </a>
        </p>
      </div>
    </section>
  );
}
