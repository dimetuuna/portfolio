import { cn } from '@/lib/cn';

export function GhostWord({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'ghost-word pointer-events-none absolute select-none whitespace-nowrap font-display uppercase leading-none tracking-[-0.04em] text-ink/[0.04]',
        className,
      )}
    >
      {children}
    </span>
  );
}
