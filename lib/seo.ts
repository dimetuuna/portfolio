import type { Metadata } from 'next';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/dictionaries/types';
import type { Project } from '@/content/projects';
import { site } from '@/content/site';

// GitHub Pages no asigna content-type a las rutas sin extension, asi que la
// imagen OG vive en /public con extension .png. Si cambia el diseno, sustituye
// public/images/og.png a mano (1200x630).
export const OG_IMAGE = {
  url: '/images/og.png',
  width: 1200,
  height: 630,
  alt: `${site.fullName} — Portfolio`,
};

/**
 * GitHub Pages sirve las rutas con barra final (`/en/`) porque el export usa
 * `trailingSlash`. El sitemap debe listar exactamente la URL canonica.
 */
export function absoluteUrl(path = ''): string {
  const base = site.url.replace(/\/+$/, '');
  const normalized = path && !path.startsWith('/') ? `/${path}` : path;

  if (!normalized || normalized === '/') return `${base}/`;

  const isFile = /\.[a-z0-9]+$/i.test(normalized);
  const needsTrailingSlash = process.env.GITHUB_PAGES === 'true' && !isFile;

  return `${base}${normalized}${needsTrailingSlash ? '/' : ''}`;
}

export function openGraphLocale(locale: Locale): 'en_US' | 'es_ES' {
  return locale === 'es' ? 'es_ES' : 'en_US';
}

export function alternateOpenGraphLocale(locale: Locale): 'en_US' | 'es_ES' {
  return locale === 'es' ? 'en_US' : 'es_ES';
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const dictionary = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: { default: dictionary.meta.title, template: `%s — ${site.fullName}` },
    description: dictionary.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', es: '/es', 'x-default': '/en' },
    },
    openGraph: {
      type: 'website',
      locale: openGraphLocale(locale),
      alternateLocale: [alternateOpenGraphLocale(locale)],
      url: `/${locale}`,
      siteName: site.fullName,
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: [OG_IMAGE.url],
    },
  };
}

export function buildProjectMetadata(project: Project, locale: Locale): Metadata {
  const description = project.metaDescription[locale];

  return {
    title: project.title,
    description,
    keywords: project.tags,
    alternates: {
      canonical: `/${locale}/work/${project.slug}`,
      languages: {
        en: `/en/work/${project.slug}`,
        es: `/es/work/${project.slug}`,
        'x-default': `/en/work/${project.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      locale: openGraphLocale(locale),
      alternateLocale: [alternateOpenGraphLocale(locale)],
      url: `/${locale}/work/${project.slug}`,
      siteName: site.fullName,
      title: project.title,
      description,
      images: [{ url: project.cover, width: 1600, height: 1000, alt: project.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description,
      images: [project.cover],
    },
  };
}
