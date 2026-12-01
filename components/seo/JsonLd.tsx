import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/dictionaries/types';
import type { Project } from '@/content/projects';
import { site } from '@/content/site';
import { absoluteUrl } from '@/lib/seo';

const CONTEXT = 'https://schema.org';

export function buildPersonSchema(locale: Locale) {
  const dictionary = getDictionary(locale);

  return {
    '@context': CONTEXT,
    '@type': 'ProfilePage',
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      name: site.fullName,
      jobTitle: dictionary.hero.role,
      url: site.url,
      email: site.email,
      image: absoluteUrl('/images/portrait.webp'),
      description: dictionary.hero.description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'A Coruña',
        addressRegion: 'Galicia',
        addressCountry: 'ES',
      },
      knowsAbout: [
        'Front-end development',
        'React',
        'TypeScript',
        'Accessibility',
        'Modern CSS',
      ],
      sameAs: [site.github],
    },
  };
}

export function buildProjectSchema(project: Project, locale: Locale) {
  return {
    '@context': CONTEXT,
    '@type': 'CreativeWork',
    name: project.title,
    description: project.metaDescription[locale],
    image: absoluteUrl(project.cover),
    url: absoluteUrl(`/${locale}/work/${project.slug}`),
    inLanguage: locale,
    dateCreated: project.year,
    genre: project.category,
    keywords: project.tags.join(', '),
    creator: {
      '@type': 'Person',
      name: site.fullName,
      url: site.url,
    },
  };
}

export function buildBreadcrumbSchema(project: Project, locale: Locale) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: locale === 'es' ? 'Inicio' : 'Home',
        item: absoluteUrl(`/${locale}`),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: project.title,
        item: absoluteUrl(`/${locale}/work/${project.slug}`),
      },
    ],
  };
}

function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function PersonJsonLd({ locale }: { locale: Locale }) {
  return <JsonLdScript data={buildPersonSchema(locale)} />;
}

export function ProjectJsonLd({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <>
      <JsonLdScript data={buildProjectSchema(project, locale)} />
      <JsonLdScript data={buildBreadcrumbSchema(project, locale)} />
    </>
  );
}
