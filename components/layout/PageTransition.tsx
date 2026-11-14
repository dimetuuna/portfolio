'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useScrollRoot } from '@/components/layout/ScrollRoot';

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const scrollRef = useScrollRoot();
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      document.getElementById(hash)?.scrollIntoView();
    } else {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [scrollRef]);

  return (
    <div data-reveal data-hydrated={hydrated} className="page-in">
      {children}
    </div>
  );
}
