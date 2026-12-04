import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { projects } from '@/content/projects';
import { ProjectDetail } from './ProjectDetail';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/work/rest-countries-api',
  useRouter: () => ({ push: vi.fn() }),
}));

const project = projects.find((item) => item.slug === 'rest-countries-api')!;
const next = projects.find((item) => item.slug === 'multi-step-form')!;

describe('project detail', () => {
  it('renders the project title as h1 and its metadata', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('heading', { level: 1, name: 'REST Countries API' })).toBeVisible();
    expect(screen.getByText('/Web App')).toBeVisible();
    expect(screen.getByText('Frontend Mentor')).toBeVisible();
    expect(screen.getByRole('link', { name: /Live Preview/ })).toBeVisible();
    expect(screen.getByRole('link', { name: /Code/ })).toHaveAttribute(
      'href',
      'https://github.com/dimetuuna/rest-countries-api',
    );
  });

  it('links back to the work section', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Back/ })).toHaveAttribute('href', '/en#work');
  });

  it('keeps the back link and a compact language toggle in the header', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Back/ })).toBeVisible();
    expect(screen.queryByTestId('status-dot')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Language/ })).toHaveAttribute(
      'href',
      '/es/work/rest-countries-api',
    );
  });

  it('links to the next project', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Next Project/ })).toHaveAttribute(
      'href',
      '/en/work/multi-step-form',
    );
  });
});
