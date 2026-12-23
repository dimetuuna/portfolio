import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { es } from '@/content/dictionaries/es';
import { ServicesSection } from './ServicesSection';

describe('services', () => {
  it('renders the local-business services in English with a contact link', () => {
    const { container } = render(<ServicesSection dictionary={en} />);
    expect(container.querySelector('#services')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'Services' })).toBeVisible();
    expect(screen.getByText('Essential website or landing page')).toBeVisible();
    expect(screen.getByText('Improve or fix your website')).toBeVisible();
    expect(screen.getByText('Direct contact, no middlemen')).toBeVisible();
    expect(screen.getByRole('link', { name: /Email me/ })).toHaveAttribute('href', '#contact');
  });

  it('renders the same services in Spanish without prices', () => {
    render(<ServicesSection dictionary={es} />);
    expect(screen.getByText('Web o landing esencial')).toBeVisible();
    expect(screen.getByText('Mejora o arreglo de tu web')).toBeVisible();
    expect(screen.getByText('Contacto directo, sin intermediarios')).toBeVisible();
    expect(document.body.textContent).not.toMatch(/€|\$|precio/i);
  });
});
