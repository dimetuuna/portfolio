'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

export function Typewriter({ text, className }: { text: string; className?: string }) {
  const [displayed, setDisplayed] = useState(text);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let cancelled = false;
    let timeoutId: number | undefined;

    const start = () => {
      console.log('Typewriter start:', text);
      setDisplayed('');
      setTyping(true);
      let index = 0;
      const step = () => {
        if (cancelled) return;
        if (index >= text.length) {
          setTyping(false);
          console.log('Typewriter done:', text);
          return;
        }
        index += 1;
        setDisplayed(text.slice(0, index));
        timeoutId = window.setTimeout(step, 45);
      };
      step();
    };

    const root = document.querySelector('[data-testid="scroll-root"]') as HTMLElement | null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        console.log('Typewriter IO:', text, entry.isIntersecting, entry.intersectionRatio);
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
