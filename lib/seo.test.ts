import { describe, expect, it, vi } from 'vitest';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import {
  absoluteUrl,
  alternateOpenGraphLocale,
  buildHomeMetadata,
  buildProjectMetadata,
  openGraphLocale,
} from './seo';

describe('seo helpers', () => {
  it('keeps canonical paths untouched outside github pages', () => {
    expect(absoluteUrl('/en')).toBe(`${site.url}/en`);
    expect(absoluteUrl('/en/work/weather-app')).toBe(`${site.url}/en/work/weather-app`);
  });

  it('adds the trailing slash github pages serves', () => {
    vi.stubEnv('GITHUB_PAGES', 'true');

    expect(absoluteUrl('/en')).toBe(`${site.url}/en/`);
    expect(absoluteUrl('/en/work/weather-app')).toBe(`${site.url}/en/work/weather-app/`);
    expect(absoluteUrl('/images/og.png')).toBe(`${site.url}/images/og.png`);

    vi.unstubAllEnvs();
  });

  it('maps locales to open graph locale codes', () => {
    expect(openGraphLocale('en')).toBe('en_US');
    expect(openGraphLocale('es')).toBe('es_ES');
    expect(alternateOpenGraphLocale('en')).toBe('es_ES');
    expect(alternateOpenGraphLocale('es')).toBe('en_US');
  });

  it('builds home metadata with a shareable static image', () => {
    const metadata = buildHomeMetadata('es');
    const openGraph = metadata.openGraph as {
      locale?: string;
      alternateLocale?: string[];
      images?: Array<{ url: string; width: number; height: number; alt?: string }>;
    };

    expect(metadata.alternates?.canonical).toBe('/es');
    expect(openGraph.locale).toBe('es_ES');
    expect(openGraph.alternateLocale).toEqual(['en_US']);
    expect(openGraph.images?.[0]).toMatchObject({
      url: '/images/og.png',
      width: 1200,
      height: 630,
    });
    expect((metadata.twitter as { card?: string } | undefined)?.card).toBe(
      'summary_large_image',
    );
  });

  it('builds project metadata from the dedicated description', () => {
    const project = projects[0];
    const metadata = buildProjectMetadata(project, 'en');
    const openGraph = metadata.openGraph as {
      locale?: string;
      alternateLocale?: string[];
      images?: Array<{ url: string; width: number; height: number }>;
    };

    expect(metadata.description).toBe(project.metaDescription.en);
    expect(metadata.alternates?.canonical).toBe(`/en/work/${project.slug}`);
    expect(openGraph.locale).toBe('en_US');
    expect(openGraph.alternateLocale).toEqual(['es_ES']);
    expect(openGraph.images?.[0]).toMatchObject({
      url: project.cover,
      width: 1600,
      height: 1000,
    });
  });
});
