import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { services } from '@/content/services';
import { ServiceAccordion } from './ServiceAccordion';

describe('service accordion', () => {
  it('opens the first visible service by default', () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    expect(screen.getByRole('button', { name: /Web Apps/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('button', { name: /Deploy & Performance/ })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('keeps only one service open', async () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    await userEvent.click(screen.getByRole('button', { name: /Deploy & Performance/ }));
    expect(screen.getByRole('button', { name: /Deploy & Performance/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('button', { name: /Web Apps/ })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('supports keyboard activation', async () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    const deploy = screen.getByRole('button', { name: /Deploy & Performance/ });
    deploy.focus();
    await userEvent.keyboard('{Enter}');
    expect(deploy).toHaveAttribute('aria-expanded', 'true');
  });

  it('renders three decorative images for each service', () => {
    const { container } = render(
      <ServiceAccordion services={services} locale="en" dictionary={en} />,
    );
    expect(container.querySelectorAll('img')).toHaveLength(6);
  });
});
