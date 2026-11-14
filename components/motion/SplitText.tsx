import React from 'react';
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
  const words = text.split(/\s+/).filter(Boolean);
  const isHeading = as === 'h1' || as === 'h2' || as === 'h3';

  const content = words.map((word, index) => (
    <React.Fragment key={`${word}-${index}`}>
      <span aria-hidden="true" className="inline-block overflow-hidden align-bottom">
        <span
          data-reveal
          className="split-word inline-block"
          style={{ animationDelay: `${index * 45}ms` }}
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
      'aria-label': text,
      role: isHeading ? undefined : 'group',
      'data-reveal': true,
      className: cn('inline-block', className),
    },
    content,
  );
}
