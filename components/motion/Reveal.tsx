'use client';

import { motion } from 'motion/react';
import { DURATION, EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { cn } from '@/lib/cn';

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div data-reveal data-motion="static" className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reveal
      data-motion="animated"
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.base, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
