'use client';

import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useScrollRoot } from '@/components/layout/ScrollRoot';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { EASE_OUT } from '@/lib/motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const scrollRef = useScrollRoot();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      document.getElementById(hash)?.scrollIntoView();
    } else {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [scrollRef]);

  if (reduced) {
    return (
      <div data-reveal data-motion="static">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reveal
      data-motion="animated"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
