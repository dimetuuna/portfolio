'use client';

import { useState } from 'react';
import { CaretDown, CaretUp } from '@phosphor-icons/react';
import { projects, type ProjectCategory } from '@/content/projects';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowButton } from '@/components/ui/ArrowButton';
import { ProjectCard } from './ProjectCard';
import { WorkFilter } from './WorkFilter';

type FilterValue = 'all' | ProjectCategory;

const VISIBLE_COUNT = 4;
const PEEK_COUNT = 2;

export function WorkSection({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [expanded, setExpanded] = useState(false);
  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);
  const shown = expanded ? visible : visible.slice(0, VISIBLE_COUNT);
  // La fila siguiente asoma bajo el degradado: se intuye que hay más proyectos.
  const peek = expanded ? [] : visible.slice(VISIBLE_COUNT, VISIBLE_COUNT + PEEK_COUNT);
  const hasMore = visible.length > VISIBLE_COUNT;

  const changeFilter = (value: FilterValue) => {
    setFilter(value);
    setExpanded(false);
  };

  return (
    <section id="work" className="scroll-mt-[80px] px-5 py-20 min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px] lg:py-28">
      <div className="mx-auto max-w-[1180px] min-[1024px]:max-w-none">
        <SectionHeading eyebrow={dictionary.work.eyebrow} ghost={dictionary.work.ghost} />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <WorkFilter value={filter} onChange={changeFilter} dictionary={dictionary} />
          <ArrowButton href={site.github} external variant="light">
            {dictionary.work.viewAll}
          </ArrowButton>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-7">
          {shown.map((project, index) => (
            <div key={project.slug} className="card-in">
              <ProjectCard project={project} locale={locale} priority={index === 0} />
            </div>
          ))}
        </div>

        {peek.length > 0 ? (
          <div
            data-testid="work-peek"
            className="relative mt-5 h-[clamp(48px,8vw,104px)] overflow-hidden lg:mt-7"
          >
            <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
              {peek.map((project) => (
                <div key={project.slug} className="card-in">
                  <ProjectCard project={project} locale={locale} />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-paper/80 to-paper" />
          </div>
        ) : null}

        {hasMore ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(10,9,9,0.45)]"
            >
              {expanded ? dictionary.work.showLess : dictionary.work.showMore}
              {expanded ? (
                <CaretUp aria-hidden="true" size={16} weight="bold" />
              ) : (
                <CaretDown aria-hidden="true" size={16} weight="bold" />
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
