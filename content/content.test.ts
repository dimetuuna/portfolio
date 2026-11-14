import { describe, expect, it } from 'vitest';
import { en } from './dictionaries/en';
import { es } from './dictionaries/es';
import { experience } from './experience';
import { projects } from './projects';
import { services } from './services';
import { site } from './site';

function shapeOf(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, child]) => [key, shapeOf(child)]),
    );
  }
  return typeof value;
}

describe('content model', () => {
  it('has identical dictionary shapes', () => {
    expect(shapeOf(en)).toEqual(shapeOf(es));
  });

  it('has no empty dictionary strings', () => {
    const walk = (value: unknown): void => {
      if (typeof value === 'string') expect(value.trim().length).toBeGreaterThan(0);
      else if (value && typeof value === 'object') Object.values(value).forEach(walk);
    };
    walk(en);
    walk(es);
  });

  it('has four projects with unique slugs and both categories', () => {
    const slugs = projects.map((project) => project.slug);
    expect(slugs).toEqual(['bloomcare', 'fragwater', 'northwind', 'orbit']);
    expect(new Set(slugs).size).toBe(4);
    expect(projects.filter((project) => project.category === 'real')).toHaveLength(2);
    expect(projects.filter((project) => project.category === 'exploration')).toHaveLength(2);
  });

  it('localizes summaries and services for every project', () => {
    for (const project of projects) {
      expect(project.summary.en.length).toBeGreaterThan(40);
      expect(project.summary.es.length).toBeGreaterThan(40);
      expect(project.services.en.length).toBeGreaterThan(0);
      expect(project.services.es.length).toBe(project.services.en.length);
    }
  });

  it('has three services and four experiences', () => {
    expect(services.map((service) => service.id)).toEqual(['uiux', 'web', 'branding']);
    expect(experience).toHaveLength(4);
    for (const item of experience) {
      expect(item.role.en.length).toBeGreaterThan(0);
      expect(item.role.es.length).toBeGreaterThan(0);
    }
  });

  it('does not reuse reference studio or team names', () => {
    const payload = JSON.stringify({ projects, services, experience, site });
    expect(payload).not.toMatch(/Mikan|Kumpin/i);
  });

  it('has a complete site identity', () => {
    expect(site.fullName).toBe('Alex Rivera');
    expect(site.email).toBe('hello@alexrivera.design');
    expect(site.socials).toHaveLength(4);
    expect(site.socials.map((social) => social.icon)).toEqual([
      'dribbble',
      'instagram',
      'linkedin',
      'behance',
    ]);
  });
});
