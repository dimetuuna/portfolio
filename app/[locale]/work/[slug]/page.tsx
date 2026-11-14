import { notFound } from 'next/navigation';
import { getProject, projects } from '@/content/projects';
import { isLocale, locales } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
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
  return (
    <main id="main" tabIndex={-1}>
      <h1>{project.title}</h1>
    </main>
  );
}
