'use client';

import { useRef, useState } from 'react';
import { projects, type ProjectCategory } from '@/content/projects';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { ProjectCard } from './ProjectCard';
import { WorkFilter } from './WorkFilter';

type FilterValue = 'all' | ProjectCategory;

export function WorkSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const gridRef = useRef<HTMLDivElement>(null);
  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="work" className="scroll-mt-0 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading eyebrow={dictionary.work.eyebrow} ghost={dictionary.work.ghost} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <WorkFilter value={filter} onChange={setFilter} dictionary={dictionary} />
          <ArrowButton
            variant="light"
            onClick={() => {
              setFilter('all');
              gridRef.current?.focus();
            }}
          >
            {dictionary.work.viewAll}
          </ArrowButton>
        </div>

        <div ref={gridRef} tabIndex={-1} className="mt-8 grid gap-5 outline-none md:grid-cols-2 lg:gap-7">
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
