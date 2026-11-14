'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';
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
      <span aria-hidden="true" className="inline-block overflow-hidden align-bottom">
        {reduced ? (
          <span data-reveal data-motion="static" className="inline-block">
            {word}
          </span>
        ) : (
          <motion.span
            data-reveal
            data-motion="animated"
            className="inline-block"
            initial={{ y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: index * 0.04 }}
          >
            {word}
          </motion.span>
        )}
      </span>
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
