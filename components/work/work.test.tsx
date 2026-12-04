import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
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
  it('shows four projects with the next row peeking under the gradient', () => {
    render(<WorkSection locale="en" dictionary={en} />);
    expect(screen.getAllByTestId('project-card')).toHaveLength(6);
    expect(screen.getByRole('heading', { level: 2, name: /^Work$/ })).toBeVisible();
    expect(screen.getByText('Interactive Card Details Form')).toBeInTheDocument();
    expect(screen.queryByText('Blog Preview Card')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show more' })).toBeVisible();
  });

  it('shows how many projects each filter holds', () => {
    render(<WorkSection locale="en" dictionary={en} />);
    expect(screen.getByRole('button', { name: 'All 7' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Web App 4' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Challenge 3' })).toBeVisible();
  });

  it('expands and collapses the list', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    const toggle = screen.getByRole('button', { name: 'Show more' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(screen.getAllByTestId('project-card')).toHaveLength(7);
    expect(screen.getByText('Blog Preview Card')).toBeInTheDocument();
    expect(screen.queryByTestId('work-peek')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Show less' }));
    expect(screen.getAllByTestId('project-card')).toHaveLength(6);
    expect(screen.queryByText('Blog Preview Card')).not.toBeInTheDocument();
  });

  it('filters challenges', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    await userEvent.click(screen.getByRole('button', { name: /^Challenge/ }));
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(3));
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
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(4));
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
