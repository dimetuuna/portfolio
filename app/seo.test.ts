import { describe, expect, it } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

describe('seo routes', () => {
  it('lists both locales and every project', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(14);
    expect(urls).toContain('https://portfolio-dimetuuna.vercel.app/en');
    expect(urls).toContain('https://portfolio-dimetuuna.vercel.app/es/work/weather-app');
  });

  it('points robots at the sitemap', () => {
    expect(robots().sitemap).toBe('https://portfolio-dimetuuna.vercel.app/sitemap.xml');
  });
});
