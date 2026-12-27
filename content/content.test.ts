import { describe, expect, it } from 'vitest';
import { en } from './dictionaries/en';
import { es } from './dictionaries/es';
import { education, experience, workExperience } from './experience';
import { projects } from './projects';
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

  it('has seven projects with unique slugs and both categories', () => {
    const slugs = projects.map((project) => project.slug);
    expect(slugs).toEqual([
      'rest-countries-api',
      'multi-step-form',
      'weather-app',
      'interactive-card-details-form',
      'rock-paper-scissors-game',
      'intro-section',
      'blog-preview-card',
    ]);
    expect(new Set(slugs).size).toBe(7);
    expect(projects.filter((project) => project.category === 'real')).toHaveLength(4);
    expect(projects.filter((project) => project.category === 'exploration')).toHaveLength(3);
  });

  it('localizes summaries and services for every project', () => {
    for (const project of projects) {
      expect(project.summary.en.length).toBeGreaterThan(40);
      expect(project.summary.es.length).toBeGreaterThan(40);
      expect(project.learned.en.length).toBeGreaterThan(20);
      expect(project.learned.es.length).toBeGreaterThan(20);
      expect(project.services.en.length).toBeGreaterThan(0);
      expect(project.services.es.length).toBe(project.services.en.length);
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/dimetuuna\//);
      expect(project.liveUrl).toMatch(/^https:\/\//);
    }
  });

  it('gives the three lead projects a complete bilingual mini case', () => {
    const withCase = projects.filter((project) => project.caseStudy);
    expect(withCase.map((project) => project.slug)).toEqual([
      'rest-countries-api',
      'multi-step-form',
      'weather-app',
    ]);
    for (const project of withCase) {
      for (const step of ['problem', 'decision', 'result'] as const) {
        expect(project.caseStudy![step].en.length).toBeGreaterThan(20);
        expect(project.caseStudy![step].es.length).toBeGreaterThan(20);
        expect(project.caseStudy![step].en).not.toMatch(/^(Problem|Decision|Result):/);
        expect(project.caseStudy![step].es).not.toMatch(/^(Problema|Decisión|Resultado):/);
      }
    }
  });

  it('keeps search descriptions inside the snippet window', () => {
    for (const project of projects) {
      for (const locale of ['en', 'es'] as const) {
        const length = project.metaDescription[locale].length;
        expect(length).toBeGreaterThanOrEqual(100);
        expect(length).toBeLessThanOrEqual(160);
      }
    }

    for (const dictionary of [en, es]) {
      const length = dictionary.meta.description.length;
      expect(length).toBeGreaterThanOrEqual(120);
      expect(length).toBeLessThanOrEqual(160);
    }
  });

  it('has real work and education entries', () => {
    expect(experience).toHaveLength(7);
    expect(workExperience).toHaveLength(3);
    expect(education).toHaveLength(4);
    for (const item of experience) {
      expect(item.role.en.length).toBeGreaterThan(0);
      expect(item.role.es.length).toBeGreaterThan(0);
    }
  });

  it('does not reuse reference studio or team names', () => {
    const payload = JSON.stringify({ projects, experience, site });
    expect(payload).not.toMatch(/Mikan|Kumpin/i);
  });

  it('has the real site identity', () => {
    expect(site.fullName).toBe('Pablo Bermejo Pérez');
    expect(site.displayName).toBe('Pablo Bermejo');
    expect(site.email).toBe('dimetuuna@gmail.com');
    expect(site.socials).toHaveLength(4);
    expect(site.socials.map((social) => social.icon)).toEqual(['github', 'linkedin', 'email', 'freelancer']);
    expect(site.github).toBe('https://github.com/dimetuuna');
    expect(site.linkedin).toBe('https://www.linkedin.com/in/dimetuuna');
    expect(site.cv).toBe('/cv-pablo-bermejo-perez.pdf');
    expect(es.recruiter.location).toBe('A Coruña · Remoto/híbrido');
    expect(en.recruiter.location).toBe('A Coruña · Remote/hybrid');
    expect(es.work.featured).toBe('Proyectos destacados');
    expect(es.work.practice).toBe('Práctica y componentes');
    expect(en.work.featured).toBe('Featured projects');
    expect(en.work.practice).toBe('Practice & components');
    expect(site.freelancer).toBe('https://www.freelancer.com/u/fb552eee3214ad5');
  });
});
