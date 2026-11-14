'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useScrollRoot } from '@/components/layout/ScrollRoot';
import { useReducedMotion } from '@/lib/useReducedMotion';

export function CloudBackdrop() {
  const scrollRef = useScrollRoot();
  const reduced = useReducedMotion();
  const { scrollY } = useScroll({ container: scrollRef });
  const y = useTransform(scrollY, [0, 2400], [0, -60]);

  const clouds = (
    <>
      <div className="cloud cloud-a" />
      <div className="cloud cloud-b" />
      <div className="cloud cloud-c" />
      <div className="cloud cloud-d" />
      <div className="cloud cloud-e" />
      <div className="cloud cloud-f" />
    </>
  );

  return (
    <div
      aria-hidden="true"
      data-testid="cloud-layer"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#d9d8d5]"
    >
      {reduced ? (
        <div data-testid="cloud-parallax" className="absolute inset-0">
          {clouds}
        </div>
      ) : (
        <motion.div data-testid="cloud-parallax" style={{ y }} className="absolute inset-0">
          {clouds}
        </motion.div>
      )}
      <div className="grain" />
    </div>
  );
}
