'use client';

import { useEffect, useRef } from 'react';
import { useScrollRoot } from '@/components/layout/ScrollRoot';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function CloudBackdrop() {
  const scrollRef = useScrollRoot();
  const reduced = useReducedMotion();
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scrollRef.current;
    const layer = layerRef.current;
    if (reduced) {
      if (layer) layer.style.transform = '';
      return;
    }
    if (!root || !layer) return;

    const onScroll = () => {
      const offset = Math.max(-60, Math.min(0, -root.scrollTop * 0.025));
      layer.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    onScroll();
    root.addEventListener('scroll', onScroll, { passive: true });
    return () => root.removeEventListener('scroll', onScroll);
  }, [reduced, scrollRef]);

  return (
    <div
      aria-hidden="true"
      data-testid="cloud-layer"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#d9d8d5]"
    >
      <div ref={layerRef} data-testid="cloud-parallax" className="absolute inset-0">
        <div className="cloud cloud-a" />
        <div className="cloud cloud-b" />
        <div className="cloud cloud-c" />
        <div className="cloud cloud-d" />
        <div className="cloud cloud-e" />
        <div className="cloud cloud-f" />
      </div>
      <div className="grain" />
    </div>
  );
}
