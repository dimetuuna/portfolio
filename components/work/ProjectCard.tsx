import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react';
import type { Locale } from '@/content/dictionaries/types';
import type { Project } from '@/content/projects';
import { AdaptiveImage } from '@/components/ui/AdaptiveImage';
import { ArtworkPlaceholder } from '@/components/ui/ArtworkPlaceholder';
import { Tag } from '@/components/ui/Tag';

export function ProjectCard({
  project,
  locale,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  priority?: boolean;
}) {
  return (
    <Link
      data-testid="project-card"
      href={`/${locale}/work/${project.slug}`}
      aria-label={project.title}
      className="group block overflow-hidden rounded-lg border border-line bg-paper transition-colors duration-300 hover:border-ink/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-panel">
        <AdaptiveImage
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          fallback={
            <ArtworkPlaceholder
              label={project.title}
              accent={project.accent}
              className="absolute inset-0"
            />
          }
        />
        <Tag className="absolute left-3 top-3 border-paper/30 bg-ink/75 text-paper backdrop-blur-sm">
          {project.tags[0]}
        </Tag>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{project.title}</h3>
            <p className="mt-1 text-xs text-muted">{project.year}</p>
          </div>
          <span className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ArrowUpRight aria-hidden="true" size={14} />
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
