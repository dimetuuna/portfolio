import { notFound } from 'next/navigation';
import { getProject, projects } from '@/content/projects';
import { getDictionary } from '@/content/dictionaries';
import { isLocale, locales } from '@/lib/i18n';
import { buildProjectMetadata } from '@/lib/seo';
import { ProjectDetail } from '@/components/work/ProjectDetail';
import { ProjectJsonLd } from '@/components/seo/JsonLd';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return { title: 'Page not found' };
  const project = getProject(slug);
  if (!project) return { title: 'Page not found' };
  return buildProjectMetadata(project, raw);
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <ProjectDetail
        project={project}
        locale={raw}
        dictionary={getDictionary(raw)}
        nextProject={nextProject}
      />
      <ProjectJsonLd project={project} locale={raw} />
    </>
  );
}
