'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useOptionalScrollRoot } from '@/components/layout/ScrollRoot';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { cn } from '@/lib/cn';

export function GhostWord({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const scrollRef = useOptionalScrollRoot();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    container: scrollRef ?? undefined,
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const base = cn(
    'pointer-events-none absolute select-none whitespace-nowrap font-display uppercase leading-none tracking-[-0.04em] text-ink/[0.04]',
    className,
  );

  if (reduced || !scrollRef) {
    return (
      <span ref={ref} aria-hidden="true" className={base}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      data-testid="ghost-word"
      style={{ y }}
      className={base}
    >
      {children}
    </motion.span>
  );
}
