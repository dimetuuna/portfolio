'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const words = text.split(/\s+/).filter(Boolean);
  const isHeading = as === 'h1' || as === 'h2' || as === 'h3';

  useEffect(() => {
    if (reduced) return;
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const content = words.map((word, index) => (
    <React.Fragment key={`${word}-${index}`}>
      <span aria-hidden="true" className="inline-block overflow-hidden align-bottom">
        <span
          data-reveal
          className="split-word inline-block"
          style={{ '--word-index': index } as React.CSSProperties}
        >
          {word}
        </span>
      </span>
      {index < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ));

  return React.createElement(
    as,
    {
      ref: ref as React.Ref<HTMLElement>,
      'aria-label': text,
      role: isHeading ? undefined : 'group',
      'data-reveal': true,
      'data-visible': visible ? 'true' : 'false',
      className: cn('split-text inline-block', className),
    },
    content,
  );
}
