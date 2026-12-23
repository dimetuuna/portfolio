'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import type { Project } from '@/content/projects';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { Tag } from '@/components/ui/Tag';
import { AdaptiveImage } from '@/components/ui/AdaptiveImage';
import { LocaleToggle } from '@/components/layout/LocaleToggle';
import { ProjectCaseStudy } from './ProjectCaseStudy';
import { ProjectGallery } from './ProjectGallery';
import { ProjectMeta } from './ProjectMeta';

export function ProjectDetail({
  project,
  locale,
  dictionary,
  nextProject,
}: {
  project: Project;
  locale: Locale;
  dictionary: Dictionary;
  nextProject: Project;
}) {
  const type = dictionary.work.types[project.category];
  const previewRef = useRef<HTMLSpanElement>(null);

  const movePreview = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const preview = previewRef.current;
    if (!preview) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(rect.width - 256, event.clientX - rect.left + 16);
    const y = Math.min(rect.height - 160, event.clientY - rect.top + 16);
    preview.style.left = `${Math.max(0, x)}px`;
    preview.style.top = `${Math.max(0, y)}px`;
  };

  return (
    <main id="main" tabIndex={-1} className="px-5 pb-16 pt-5 min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px]">
      <div className="mx-auto max-w-[1180px] min-[1024px]:max-w-none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <Link
            href={`/${locale}#work`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            {dictionary.common.back}
          </Link>
          <LocaleToggle locale={locale} dictionary={dictionary} />
        </div>

        <header className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
              <Tag>{project.year}</Tag>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-none tracking-[-0.055em]">
                {project.title}
              </h1>
              <span className="text-lg text-muted">/{type}</span>
            </div>

            {project.caseStudy ? (
              <ProjectCaseStudy
                caseStudy={project.caseStudy}
                locale={locale}
                dictionary={dictionary}
              />
            ) : (
              <p className="mt-5 max-w-[560px] text-base leading-relaxed text-muted">
                {project.summary[locale]}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-2">
              {project.liveUrl ? (
                <ArrowButton href={project.liveUrl} external>
                  {dictionary.common.livePreview}
                </ArrowButton>
              ) : null}
              <ArrowButton href={project.repoUrl} external variant="light">
                {dictionary.common.code}
              </ArrowButton>
              <ArrowButton href={`mailto:${site.email}`} variant="light">
                {dictionary.common.contactMe}
              </ArrowButton>
            </div>
          </div>

          <ProjectMeta project={project} locale={locale} dictionary={dictionary} />
        </header>

        <ProjectGallery project={project} />

        <section className="mt-12 max-w-[720px]">
          <h2 className="eyebrow text-muted mb-3">{dictionary.common.learned}</h2>
          <p className="text-base leading-relaxed text-ink/80">{project.learned[locale]}</p>
        </section>

        <Link
          href={`/${locale}/work/${nextProject.slug}`}
          onMouseMove={movePreview}
          className="group relative mt-14 flex items-center justify-between gap-6 border-t border-line pt-6"
        >
          <span
            ref={previewRef}
            aria-hidden="true"
            className="pointer-events-none absolute z-20 hidden aspect-[16/10] w-[240px] scale-95 overflow-hidden rounded-xl bg-panel opacity-0 shadow-[0_18px_40px_-24px_rgba(15,15,14,0.45)] transition duration-300 group-hover:scale-100 group-hover:opacity-100 sm:block"
          >
            <AdaptiveImage
              src={nextProject.cover}
              alt=""
              fill
              sizes="240px"
              className="object-cover"
              fallback={null}
            />
          </span>
          <span>
            <span className="eyebrow block text-muted">{dictionary.common.nextProject}</span>
            <span className="mt-2 block font-display text-3xl font-medium uppercase tracking-[-0.04em]">
              {nextProject.title}
            </span>
          </span>
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink">
            <ArrowUpRight aria-hidden="true" size={20} />
          </span>
        </Link>
      </div>
    </main>
  );
}






