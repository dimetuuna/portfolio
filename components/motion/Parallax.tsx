'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useOptionalScrollRoot } from '@/components/layout/ScrollRoot';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { cn } from '@/lib/cn';

export function Parallax({
  children,
  speed = 40,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useOptionalScrollRoot();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    container: scrollRef ?? undefined,
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  if (reduced || !scrollRef) {
    return (
      <div ref={ref} className={cn(className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} style={{ y }} className={cn(className)}>
      {children}
    </motion.div>
  );
}
