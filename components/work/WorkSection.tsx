'use client';

import { useState } from 'react';
import { projects, type ProjectCategory } from '@/content/projects';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { ProjectCard } from './ProjectCard';
import { WorkFilter } from './WorkFilter';

type FilterValue = 'all' | ProjectCategory;

export function WorkSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);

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

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-7">
          {visible.map((project, index) => (
            <div key={project.slug} className="card-in">
              <ProjectCard project={project} locale={locale} priority={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}





