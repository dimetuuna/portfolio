import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import type { Project } from '@/content/projects';
import { ProjectCard } from './ProjectCard';
import { WorkSection } from './WorkSection';

const mockProject: Project = {
  slug: 'bloomcare',
  title: 'BloomCare',
  year: '2025',
  category: 'real',
  tags: ['Landing Page'],
  summary: { en: 'Summary', es: 'Resumen' },
  services: { en: ['UI/UX Design'], es: ['Diseño UI/UX'] },
  timeline: '4 Weeks',
  tools: ['figma'],
  cover: '/images/work/bloomcare.webp',
  gallery: [],
  accent: 'clay',
};

describe('work', () => {
  it('shows all four projects by default', () => {
    render(<WorkSection locale="en" dictionary={en} />);
    expect(screen.getAllByTestId('project-card')).toHaveLength(4);
    expect(screen.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
  });

  it('filters exploration projects', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    await userEvent.click(screen.getByRole('button', { name: 'Exploration' }));
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(2));
    expect(screen.getByText('Northwind')).toBeVisible();
    expect(screen.getByText('Orbit')).toBeVisible();
    expect(screen.queryByText('BloomCare')).not.toBeInTheDocument();
  });

  it('filters real projects and marks the active filter', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    const real = screen.getByRole('button', { name: 'Real Project' });
    await userEvent.click(real);
    expect(real).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(2));
  });

  it('links each card to its localized detail route', () => {
    render(<ProjectCard project={{ ...mockProject, slug: 'fragwater', title: 'FragWater' }} locale="es" />);
    expect(screen.getByRole('link', { name: /FragWater/ })).toHaveAttribute('href', '/es/work/fragwater');
  });

  it('renders an artwork fallback when the cover fails', () => {
    render(<ProjectCard project={mockProject} locale="en" />);
    fireEvent.error(screen.getByRole('img', { name: 'BloomCare' }));
    expect(screen.getByTestId('artwork-placeholder')).toBeVisible();
  });
});
