import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { projects } from '@/content/projects';
import { ProjectDetail } from './ProjectDetail';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/work/fragwater',
  useRouter: () => ({ push: vi.fn() }),
}));

const project = projects.find((item) => item.slug === 'fragwater')!;
const next = projects.find((item) => item.slug === 'northwind')!;

describe('project detail', () => {
  it('renders the project title as h1 and its metadata', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('heading', { level: 1, name: 'FragWater' })).toBeVisible();
    expect(screen.getByText('/Real Project')).toBeVisible();
    expect(screen.getByText('4 Weeks')).toBeVisible();
    expect(screen.getByRole('link', { name: /Live Preview/ })).toBeVisible();
  });

  it('links back to the work section', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Back/ })).toHaveAttribute('href', '/en#work');
  });

  it('links to the next project', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Next Project/ })).toHaveAttribute(
      'href',
      '/en/work/northwind',
    );
  });
});
