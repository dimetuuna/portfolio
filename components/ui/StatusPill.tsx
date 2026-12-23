import { cn } from '@/lib/cn';

export function StatusPill({
  label,
  href,
  className,
}: {
  label: string;
  href?: string;
  className?: string;
}) {
  const classes = cn(
    'inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-[12px] font-semibold text-ink shadow-[0_4px_14px_-8px_rgba(0,0,0,0.35)]',
    href &&
      'transition-[border-color,background-color] duration-200 ease-out hover:border-ink/30 hover:bg-panel',
    className,
  );
  const content = (
    <>
      <span
        data-testid="status-dot"
        aria-hidden="true"
        className="size-2 rounded-full bg-status shadow-[0_0_0_3px_rgba(53,199,89,0.14)] status-dot"
      />
      {label}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return <span className={classes}>{content}</span>;
}
