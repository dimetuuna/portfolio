'use client';

import { useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { cn } from '@/lib/cn';

export function Magnetic({
  children,
  strength = 0.18,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [moving, setMoving] = useState(false);

  return (
    <div
      ref={ref}
      className={cn('inline-block', className)}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: moving ? 'transform 120ms ease-out' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType === 'touch') return;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setMoving(true);
        setOffset({
          x: (event.clientX - (rect.left + rect.width / 2)) * strength,
          y: (event.clientY - (rect.top + rect.height / 2)) * strength,
        });
      }}
      onPointerLeave={() => {
        setMoving(false);
        setOffset({ x: 0, y: 0 });
      }}
    >
      {children}
    </div>
  );
}
