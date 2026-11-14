import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { ScrollRoot, ScrollRootProvider } from './ScrollRoot';
import { LocaleSwitch } from './LocaleSwitch';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

const { push, pathname } = vi.hoisted(() => ({
  push: vi.fn(),
  pathname: { value: '/en/work/rest-countries-api' },
}));

vi.mock('next/navigation', () => ({
  usePathname: () => pathname.value,
  useRouter: () => ({ push }),
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ScrollRootProvider>
    <ScrollRoot>{children}</ScrollRoot>
  </ScrollRootProvider>
);

describe('navigation', () => {
  it('links to every section with counts', () => {
    render(<NavLinks dictionary={en} />);
    expect(screen.getByRole('link', { name: /Work/ })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /Service/ })).toHaveAttribute('href', '#service');
    expect(screen.getByRole('link', { name: /Experience/ })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: /Contact/ })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /Work/ })).toHaveTextContent('06');
  });

  it('points the locale switch at the counterpart route', () => {
    pathname.value = '/en/work/rest-countries-api';
    render(<LocaleSwitch locale="en" dictionary={en} />);
    expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute(
      'href',
      '/es/work/rest-countries-api',
    );
    expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute(
      'href',
      '/en/work/rest-countries-api',
    );
  });

  it('switches ES back to EN', () => {
    pathname.value = '/es/work/rest-countries-api';
    render(<LocaleSwitch locale="es" dictionary={en} />);
    expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute(
      'href',
      '/en/work/rest-countries-api',
    );
    expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute(
      'href',
      '/es/work/rest-countries-api',
    );
  });

  it('opens and closes the mobile menu with Escape', async () => {
    render(<MobileMenu locale="en" dictionary={en} />, { wrapper });
    const trigger = screen.getByRole('button', { name: en.nav.menu });
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: /Work/ })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
