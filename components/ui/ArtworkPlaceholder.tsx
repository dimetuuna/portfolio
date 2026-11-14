import { cn } from '@/lib/cn';

type Accent = 'ink' | 'clay' | 'sand' | 'cocoa';

const gradients: Record<Accent, string> = {
  ink: 'linear-gradient(135deg, #2a2927 0%, #0a0909 100%)',
  clay: 'linear-gradient(135deg, #9c6455 0%, #5e3a30 100%)',
  sand: 'linear-gradient(135deg, #ceb3a6 0%, #9c6455 100%)',
  cocoa: 'linear-gradient(135deg, #5e3a30 0%, #0a0909 100%)',
};

function initials(label: string) {
  return label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}

export function ArtworkPlaceholder({
  label,
  accent = 'ink',
  className,
}: {
  label: string;
  accent?: Accent;
  className?: string;
}) {
  return (
    <div
      data-testid="artwork-placeholder"
      role="img"
      aria-label={label}
      className={cn('relative flex items-center justify-center overflow-hidden', className)}
      style={{ background: gradients[accent] }}
    >
      <span
        aria-hidden="true"
        className="font-display text-[clamp(3rem,8vw,7rem)] font-bold uppercase tracking-[-0.05em] text-paper/70"
      >
        {initials(label)}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
