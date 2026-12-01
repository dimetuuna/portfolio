import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { absoluteUrl } from '@/lib/seo';
import { locales } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    {
      url: absoluteUrl(`/${locale}`),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(`/${locale}/work/${project.slug}`),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ]);
}
