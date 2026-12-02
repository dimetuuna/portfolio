import { cn } from '@/lib/cn';

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-paper/80 px-3 py-1 text-[12px] font-semibold text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
