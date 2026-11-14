import { cn } from '@/lib/cn';

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn('reveal', className)}
      style={{ animationDelay: delay ? `${delay}s` : undefined, '--reveal-y': `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
