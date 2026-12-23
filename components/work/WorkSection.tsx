'use client';

import { useState } from 'react';
import { projects, type ProjectCategory } from '@/content/projects';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { ProjectCard, ProjectRow } from './ProjectCard';
import { WorkFilter } from './WorkFilter';

type FilterValue = 'all' | ProjectCategory;

export function WorkSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);
  // Jerarquía: los proyectos con mini-caso lideran en tarjeta grande;
  // el resto queda como práctica en filas compactas, sin esconder ninguno.
  const featured = visible.filter((project) => project.caseStudy);
  const practice = visible.filter((project) => !project.caseStudy);

  return (
    <section id="work" className="scroll-mt-[80px] px-5 py-20 min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px] lg:py-28">
      <div className="mx-auto max-w-[1180px] min-[1024px]:max-w-none">
        <SectionHeading eyebrow={dictionary.work.eyebrow} ghost={dictionary.work.ghost} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <WorkFilter value={filter} onChange={setFilter} dictionary={dictionary} />
          <ArrowButton href={site.github} external variant="light">
            {dictionary.work.viewAll}
          </ArrowButton>
        </div>

        {featured.length > 0 ? (
          <>
            <h3 className="mt-12 font-display text-xl font-semibold uppercase tracking-[-0.02em] text-ink sm:text-2xl">
              {dictionary.work.featured}
            </h3>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {featured.map((project, index) => (
                <div
                  key={project.slug}
                  className={`card-in ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                >
                  <ProjectCard project={project} locale={locale} priority={index === 0} />
                </div>
              ))}
            </div>
          </>
        ) : null}

        {practice.length > 0 ? (
          <>
            <h3 className="mt-14 font-display text-xl font-semibold uppercase tracking-[-0.02em] text-ink sm:text-2xl">
              {dictionary.work.practice}
            </h3>
            <ul className="mt-4 border-t border-line">
              {practice.map((project) => (
                <li key={project.slug} className="border-b border-line">
                  <ProjectRow project={project} locale={locale} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}
