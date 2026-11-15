import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { es } from '@/content/dictionaries/es';
import { StackSection } from './StackSection';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('stack', () => {
  it('renders the toolkit heading, groups and tools', () => {
    render(<StackSection locale="en" dictionary={en} />);
    expect(screen.getByRole('heading', { level: 2, name: /Toolkit/ })).toBeVisible();
    expect(screen.getByText('TypeScript')).toBeVisible();
    expect(screen.getByText('Next.js')).toBeVisible();
    expect(screen.getByText('Playwright')).toBeVisible();
    expect(screen.getByText('Spoken languages')).toBeVisible();
    expect(screen.getAllByText('Native')).toHaveLength(2);
  });

  it('localizes labels and language levels in Spanish', () => {
    render(<StackSection locale="es" dictionary={es} />);
    expect(screen.getByRole('heading', { level: 2, name: /Herramientas/ })).toBeVisible();
    expect(screen.getByText('Lenguajes')).toBeVisible();
    expect(screen.getByText('Gallego')).toBeVisible();
    expect(screen.getByText('Intermedio')).toBeVisible();
  });
});
