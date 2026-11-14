'use client';

import React from 'react';
import { motion } from 'motion/react';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { cn } from '@/lib/cn';

type SplitTag = 'span' | 'h1' | 'h2' | 'h3';

export function SplitText({
  text,
  className,
  as = 'span',
}: {
  text: string;
  className?: string;
  as?: SplitTag;
}) {
  const reduced = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);
  const isHeading = as === 'h1' || as === 'h2' || as === 'h3';

  const content = words.map((word, index) => (
    <React.Fragment key={`${word}-${index}`}>
      <motion.span
        aria-hidden="true"
        data-reveal
        data-motion={reduced ? 'static' : 'animated'}
        className="inline-block overflow-hidden align-bottom"
        initial={reduced ? false : 'hidden'}
        whileInView={reduced ? undefined : 'visible'}
        viewport={VIEWPORT_ONCE}
      >
        {reduced ? (
          <span className="inline-block">{word}</span>
        ) : (
          <motion.span
            data-reveal
            data-motion="animated"
            className="inline-block"
            variants={{
              hidden: { y: '110%' },
              visible: {
                y: '0%',
                transition: { duration: 0.7, ease: EASE_OUT, delay: index * 0.04 },
              },
            }}
          >
            {word}
          </motion.span>
        )}
      </motion.span>
      {index < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ));

  return React.createElement(
    as,
    {
      'aria-label': text,
      role: isHeading ? undefined : 'group',
      'data-reveal': true,
      'data-motion': reduced ? 'static' : 'animated',
      className: cn('inline-block', className),
    },
    content,
  );
}
