import { notFound } from 'next/navigation';
import { getProject, projects } from '@/content/projects';
import { getDictionary } from '@/content/dictionaries';
import { isLocale, locales } from '@/lib/i18n';
import { ProjectDetail } from '@/components/work/ProjectDetail';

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
  return {
    title: project.title,
    description: project.summary[raw],
    alternates: {
      canonical: `/${raw}/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        es: `/es/work/${slug}`,
        'x-default': `/en/work/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: `/${raw}/work/${slug}`,
      title: project.title,
      description: project.summary[raw],
      images: [{ url: project.cover, width: 1600, height: 1000, alt: project.title }],
    },
  };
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
    <ProjectDetail
      project={project}
      locale={raw}
      dictionary={getDictionary(raw)}
      nextProject={nextProject}
    />
  );
}
