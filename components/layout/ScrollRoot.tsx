'use client';

import { createContext, useContext, useEffect, useRef } from 'react';

const ScrollRootContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

export function ScrollRootProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <ScrollRootContext.Provider value={ref}>{children}</ScrollRootContext.Provider>;
}

export function ScrollRoot({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useScrollRoot();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target !== document.body && target !== element) return;

      const page = element.clientHeight * 0.9;
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      switch (event.key) {
        case 'PageDown':
          element.scrollBy({ top: page, behavior });
          break;
        case 'PageUp':
          element.scrollBy({ top: -page, behavior });
          break;
        case 'Home':
          element.scrollTo({ top: 0, behavior });
          break;
        case 'End':
          element.scrollTo({ top: element.scrollHeight, behavior });
          break;
        case 'ArrowDown':
          element.scrollBy({ top: 80, behavior });
          break;
        case 'ArrowUp':
          element.scrollBy({ top: -80, behavior });
          break;
        case ' ':
          element.scrollBy({ top: page, behavior });
          break;
        default:
          return;
      }
      event.preventDefault();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ref]);

  return (
    <div
      ref={ref}
      data-testid="scroll-root"
      role="region"
      aria-label={label}
      tabIndex={0}
      className="scroll-root h-full"
    >
      {children}
    </div>
  );
}

export function useScrollRoot() {
  const context = useContext(ScrollRootContext);
  if (!context) throw new Error('useScrollRoot must be used within ScrollRootProvider');
  return context;
}

export function useOptionalScrollRoot() {
  return useContext(ScrollRootContext);
}
