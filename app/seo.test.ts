import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { site } from '@/content/site';
import robots from './robots';
import sitemap from './sitemap';

describe('seo routes', () => {
  it('lists both locales and every project', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(16);
    expect(urls).toContain(`${site.url}/en`);
    expect(urls).toContain(`${site.url}/es/work/weather-app`);
    expect(urls).toContain(`${site.url}/en/work/interactive-card-details-form`);
  });

  it('lists the canonical github pages urls with a trailing slash', () => {
    vi.stubEnv('GITHUB_PAGES', 'true');

    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain(`${site.url}/en/`);
    expect(urls).toContain(`${site.url}/es/work/weather-app/`);
    expect(urls.every((url) => !url.endsWith('.xml'))).toBe(true);

    vi.unstubAllEnvs();
  });

  it('points robots at the sitemap', () => {
    expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`);
  });

  it('ships a png open graph image with the expected size', () => {
    const png = readFileSync('public/images/og.png');

    expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });

  it('does not rely on the extensionless generated og route', () => {
    expect(existsSync('app/[locale]/opengraph-image.tsx')).toBe(false);
  });

  it('falls back to the deployed github pages origin when no site url is set', async () => {
    const original = process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXT_PUBLIC_SITE_URL;
    vi.resetModules();

    const { site: freshSite } = await import('@/content/site');

    expect(freshSite.url).toBe('https://dimetuuna.github.io/portfolio');

    if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = original;
    vi.resetModules();
  });
});
