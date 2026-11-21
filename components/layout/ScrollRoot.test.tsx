import { render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ScrollRoot, ScrollRootProvider, useScrollRoot } from './ScrollRoot';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ScrollRootProvider>
    <ScrollRoot label="Main content">{children}</ScrollRoot>
  </ScrollRootProvider>
);

describe('ScrollRoot', () => {
  it('provides the scroll container ref', () => {
    const { result } = renderHook(() => useScrollRoot(), { wrapper });
    expect(result.current.current).toBeInstanceOf(HTMLDivElement);
    expect(result.current.current).toHaveAttribute('data-testid', 'scroll-root');
  });

  it('throws outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useScrollRoot())).toThrow(
      'useScrollRoot must be used within ScrollRootProvider',
    );
  });

  it('renders children', () => {
    render(
      <ScrollRootProvider>
        <ScrollRoot label="Main content">
          <p>Contenido</p>
        </ScrollRoot>
      </ScrollRootProvider>,
    );
    expect(screen.getByText('Contenido')).toBeVisible();
  });
});

