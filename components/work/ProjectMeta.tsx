import type { Dictionary, Locale } from '@/content/dictionaries/types';
import type { Project, ToolId } from '@/content/projects';

const toolLabels: Record<ToolId, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  react: 'React',
  vite: 'Vite',
  leaflet: 'Leaflet',
  git: 'Git',
  github: 'GitHub',
  vercel: 'Vercel',
  netlify: 'Netlify',
};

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
        <dt className="eyebrow text-muted">{dictionary.common.service}</dt>
        <dd className="mt-2 text-sm text-ink">{project.services[locale].join(', ')}</dd>
      </div>
      <div>
        <dt className="eyebrow text-muted">{dictionary.common.timeline}</dt>
        <dd className="mt-2 text-sm text-ink">{project.timeline}</dd>
      </div>
      <div>
        <dt className="eyebrow text-muted">{dictionary.common.tools}</dt>
        <dd className="mt-2 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-3 text-xs text-ink"
            >
              {toolLabels[tool]}
            </span>
          ))}
        </dd>
      </div>
    </dl>
  );
}

