import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { es } from '@/content/dictionaries/es';
import { ExperienceSection } from './ExperienceSection';

describe('experience', () => {
  it('renders the dark section with all roles in English', () => {
    render(<ExperienceSection locale="en" dictionary={en} />);
    expect(screen.getByRole('heading', { level: 2, name: /Experience/ })).toBeVisible();
    expect(screen.getByText('Northwind Studio')).toBeInTheDocument();
    expect(screen.getByText('9+ years of experience')).toBeVisible();
    expect(screen.getAllByTestId('experience-row')).toHaveLength(4);
  });

  it('localizes roles in Spanish', () => {
    render(<ExperienceSection locale="es" dictionary={es} />);
    expect(screen.getByText('Director Creativo')).toBeInTheDocument();
    expect(screen.getByText(/Nov 2025/)).toHaveTextContent('Ahora');
  });
});
