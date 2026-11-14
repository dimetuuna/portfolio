'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import type { Project } from '@/content/projects';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { StatusPill } from '@/components/ui/StatusPill';
import { Tag } from '@/components/ui/Tag';
import { LocaleSwitch } from '@/components/layout/LocaleSwitch';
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

  return (
    <main id="main" tabIndex={-1} className="px-5 pb-16 pt-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <Link
            href={`/${locale}#work`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            {dictionary.common.back}
          </Link>
          <div className="flex items-center gap-2">
            <StatusPill label={dictionary.status.available} />
            <LocaleSwitch locale={locale} dictionary={dictionary} />
          </div>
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

            <p className="mt-5 max-w-[560px] text-base leading-relaxed text-muted">
              {project.summary[locale]}
            </p>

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

        <Link
          href={`/${locale}/work/${nextProject.slug}`}
          className="group mt-14 flex items-center justify-between gap-6 border-t border-line pt-6"
        >
          <span>
            <span className="eyebrow block">{dictionary.common.nextProject}</span>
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
