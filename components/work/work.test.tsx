import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { es } from '@/content/dictionaries/es';
import type { Project } from '@/content/projects';
import { ProjectCard } from './ProjectCard';
import { WorkSection } from './WorkSection';

const mockProject: Project = {
  slug: 'rest-countries-api',
  title: 'REST Countries API',
  year: '2026',
  category: 'real',
  tags: ['React', 'TypeScript'],
  summary: { en: 'Summary', es: 'Resumen' },
  metaDescription: { en: 'Summary', es: 'Resumen' },
  learned: { en: 'Learned', es: 'Aprendido' },
  services: { en: ['Front-end Development'], es: ['Desarrollo Front-end'] },
  timeline: 'Frontend Mentor',
  tools: ['react', 'typescript', 'vercel'],
  cover: '/images/work/rest-countries-api.webp',
  gallery: [],
  liveUrl: 'https://rest-countries-api-fawn-delta.vercel.app',
  repoUrl: 'https://github.com/dimetuuna/rest-countries-api',
  accent: 'ink',
};

describe('work', () => {
  it('leads with three featured cards and the rest as compact practice rows', () => {
    render(<WorkSection locale="en" dictionary={en} />);
    expect(screen.getByRole('heading', { level: 2, name: /^Work$/ })).toBeVisible();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Featured projects' }),
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Practice & components' }),
    ).toBeVisible();
    expect(screen.getAllByTestId('project-card')).toHaveLength(3);
    expect(screen.getAllByTestId('project-row')).toHaveLength(4);
    for (const title of ['REST Countries API', 'Multi-step Form', 'Weather App']) {
      expect(screen.getByRole('link', { name: title })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: 'Blog Preview Card' })).toHaveAttribute(
      'href',
      '/en/work/blog-preview-card',
    );
    expect(screen.getByRole('link', { name: 'Interactive Card Details Form' })).toHaveAttribute(
      'href',
      '/en/work/interactive-card-details-form',
    );
    expect(screen.queryByRole('button', { name: 'Show more' })).not.toBeInTheDocument();
    expect(screen.queryByTestId('work-peek')).not.toBeInTheDocument();
  });

  it('labels the hierarchy in Spanish', () => {
    render(<WorkSection locale="es" dictionary={es} />);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Proyectos destacados' }),
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Práctica y componentes' }),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Blog Preview Card' })).toHaveAttribute(
      'href',
      '/es/work/blog-preview-card',
    );
  });

  it('shows how many projects each filter holds', () => {
    render(<WorkSection locale="en" dictionary={en} />);
    expect(screen.getByRole('button', { name: 'All 7' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Web App 4' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Challenge 3' })).toBeVisible();
  });

  it('filters challenges', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    await userEvent.click(screen.getByRole('button', { name: /^Challenge/ }));
    await waitFor(() => expect(screen.getAllByTestId('project-row')).toHaveLength(3));
    expect(screen.queryAllByTestId('project-card')).toHaveLength(0);
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Featured projects' }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Rock Paper Scissors')).toBeInTheDocument();
    expect(screen.getByText('Intro Section')).toBeInTheDocument();
    expect(screen.getByText('Blog Preview Card')).toBeInTheDocument();
    expect(screen.queryByText('REST Countries API')).not.toBeInTheDocument();
  });

  it('filters web apps and marks the active filter', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    const real = screen.getByRole('button', { name: /^Web App/ });
    await userEvent.click(real);
    expect(real).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(3));
    expect(screen.getAllByTestId('project-row')).toHaveLength(1);
  });

  it('links each card to its localized detail route', () => {
    render(
      <ProjectCard
        project={{ ...mockProject, slug: 'multi-step-form', title: 'Multi-step Form' }}
        locale="es"
      />,
    );
    expect(screen.getByRole('link', { name: /Multi-step Form/ })).toHaveAttribute(
      'href',
      '/es/work/multi-step-form',
    );
  });

  it('renders an artwork fallback when the cover fails', () => {
    render(<ProjectCard project={mockProject} locale="en" />);
    fireEvent.error(screen.getByRole('img', { name: 'REST Countries API' }));
    expect(screen.getByTestId('artwork-placeholder')).toBeVisible();
  });
});
