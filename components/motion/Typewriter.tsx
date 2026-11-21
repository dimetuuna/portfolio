'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

export function Typewriter({ text, className }: { text: string; className?: string }) {
  const [displayed, setDisplayed] = useState(text);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: number | undefined;

    const start = () => {
      const begin = () => {
        if (cancelled) return;
        setDisplayed('');
        setTyping(true);
        let index = 0;
        const step = () => {
          if (cancelled) return;
          if (index >= text.length) {
            setTyping(false);
            return;
          }
          index += 1;
          setDisplayed(text.slice(0, index));
          timeoutId = window.setTimeout(step, 50);
        };
        // Small pause so the empty heading is visible before typing begins.
        timeoutId = window.setTimeout(step, 200);
      };
      begin();
    };

    const root = document.querySelector('[data-testid="scroll-root"]') as HTMLElement | null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          start();
        }
      },
      { root, threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      cancelled = true;
      if (timeoutId) window.clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [text]);

  return (
    <span ref={ref} className={cn('typewriter', className)} aria-label={text}>
      {displayed}
      {typing ? <span aria-hidden="true" className="typewriter-cursor" /> : null}
    </span>
  );
}
