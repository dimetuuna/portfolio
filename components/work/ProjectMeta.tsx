import { FigmaLogo, FramerLogo } from '@phosphor-icons/react';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import type { Project, ToolId } from '@/content/projects';

const toolLabels: Record<ToolId, string> = { figma: 'Figma', framer: 'Framer' };
const toolIcons = { figma: FigmaLogo, framer: FramerLogo };

export function ProjectMeta({
  project,
  locale,
  dictionary,
}: {
  project: Project;
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <dl className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
      <div>
        <dt className="eyebrow">{dictionary.common.service}</dt>
        <dd className="mt-2 text-sm text-ink">{project.services[locale].join(', ')}</dd>
      </div>
      <div>
        <dt className="eyebrow">{dictionary.common.timeline}</dt>
        <dd className="mt-2 text-sm text-ink">{project.timeline}</dd>
      </div>
      <div>
        <dt className="eyebrow">{dictionary.common.tools}</dt>
        <dd className="mt-2 flex items-center gap-3">
          {project.tools.map((tool) => {
            const Icon = toolIcons[tool];
            return (
              <span key={tool} className="inline-flex items-center gap-2 text-sm text-ink">
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-line bg-paper">
                  <Icon aria-hidden="true" size={18} />
                </span>
                {toolLabels[tool]}
              </span>
            );
          })}
        </dd>
      </div>
    </dl>
  );
}
