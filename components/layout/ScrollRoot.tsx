'use client';

import { createContext, useContext, useRef } from 'react';

const ScrollRootContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

export function ScrollRootProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <ScrollRootContext.Provider value={ref}>{children}</ScrollRootContext.Provider>;
}

export function ScrollRoot({ children }: { children: React.ReactNode }) {
  const ref = useScrollRoot();
  return (
    <div ref={ref} data-testid="scroll-root" className="scroll-root h-full">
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
