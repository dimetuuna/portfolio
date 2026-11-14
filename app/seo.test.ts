import { describe, expect, it } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

describe('seo routes', () => {
  it('lists both locales and every project', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(10);
    expect(urls).toContain('https://alexrivera.design/en');
    expect(urls).toContain('https://alexrivera.design/es/work/orbit');
  });

  it('points robots at the sitemap', () => {
    expect(robots().sitemap).toBe('https://alexrivera.design/sitemap.xml');
  });
});
