import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { es } from '@/content/dictionaries/es';
import { ExperienceSection } from './ExperienceSection';

describe('experience', () => {
  it('renders professional experience and education', () => {
    render(<ExperienceSection locale="en" dictionary={en} />);
    expect(screen.getByRole('heading', { level: 2, name: /Experience/ })).toBeVisible();
    expect(screen.getAllByText('Bermejo Representaciones')).toHaveLength(2);
    expect(screen.getByText('From installations to interfaces.')).toBeVisible();
    expect(screen.getAllByTestId('experience-row')).toHaveLength(3);
    expect(screen.getAllByTestId('education-row')).toHaveLength(4);
    expect(screen.getByText('IES Cruceiro Baleares')).toBeInTheDocument();
  });

  it('localizes the Spanish roles and education label', () => {
    render(<ExperienceSection locale="es" dictionary={es} />);
    expect(screen.getByText('Técnico instalador y reparto (autónomo)')).toBeInTheDocument();
    expect(screen.getByText('Formación')).toBeInTheDocument();
    expect(screen.getByText('De las instalaciones a las interfaces.')).toBeVisible();
  });
});
