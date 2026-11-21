import { cn } from '@/lib/cn';

export function StatusPill({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] font-medium text-ink shadow-[0_4px_14px_-8px_rgba(0,0,0,0.35)] sm:text-xs',
        className,
      )}
    >
      <span
        data-testid="status-dot"
        aria-hidden="true"
        className="size-2 rounded-full bg-status shadow-[0_0_0_3px_rgba(53,199,89,0.14)] status-dot"
      />
      {label}
    </span>
  );
}
