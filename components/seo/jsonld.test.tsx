import { describe, expect, it } from 'vitest';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import {
  buildBreadcrumbSchema,
  buildPersonSchema,
  buildProjectSchema,
} from './jsonld';

describe('structured data', () => {
  it('describes the home page as a person profile', () => {
    const schema = buildPersonSchema('en');
    const person = schema.mainEntity;

    expect(schema['@type']).toBe('ProfilePage');
    expect(person['@type']).toBe('Person');
    expect(person.name).toBe(site.fullName);
    expect(person.url).toBe(site.url);
    expect(person.image).toBe(`${site.url}/images/portrait.webp`);
    expect(person.address).toMatchObject({
      '@type': 'PostalAddress',
      addressLocality: 'A Coruña',
      addressCountry: 'ES',
    });
    expect(person.knowsAbout.length).toBeGreaterThan(3);
    expect(person.sameAs).toEqual([site.github]);
    expect(JSON.stringify(schema)).not.toContain('mailto:');
  });

  it('describes a project as a creative work instead of a profile', () => {
    const project = projects[0];
    const schema = buildProjectSchema(project, 'es');

    expect(schema['@type']).toBe('CreativeWork');
    expect(schema.name).toBe(project.title);
    expect(schema.description).toBe(project.metaDescription.es);
    expect(schema.url).toBe(`${site.url}/es/work/${project.slug}`);
    expect(schema.image).toBe(`${site.url}${project.cover}`);
    expect(schema.inLanguage).toBe('es');
    expect(schema.creator).toMatchObject({ '@type': 'Person', name: site.fullName });
  });

  it('builds a localized breadcrumb for a project', () => {
    const project = projects[0];
    const schema = buildBreadcrumbSchema(project, 'es');

    expect(schema['@type']).toBe('BreadcrumbList');
    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[0]).toMatchObject({
      position: 1,
      name: 'Inicio',
      item: `${site.url}/es`,
    });
    expect(schema.itemListElement[1]).toMatchObject({
      position: 2,
      name: project.title,
      item: `${site.url}/es/work/${project.slug}`,
    });
  });
});
