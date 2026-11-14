'use client';

import { useEffect } from 'react';
import { useScrollRoot } from '@/components/layout/ScrollRoot';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const scrollRef = useScrollRoot();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      document.getElementById(hash)?.scrollIntoView();
    } else {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [scrollRef]);

  return (
    <div data-reveal className="page-in">
      {children}
    </div>
  );
}
