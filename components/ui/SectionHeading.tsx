import { cn } from '@/lib/cn';
import { GhostWord } from './GhostWord';
import { Typewriter } from '@/components/motion/Typewriter';

interface SectionHeadingProps {
  eyebrow: string;
  ghost: string;
  right?: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  ghost,
  right,
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <GhostWord
        className={cn(
          '-top-[0.45em] left-1/2 z-0 -translate-x-1/2 text-[14vw]',
          tone === 'dark' ? 'text-paper/[0.05]' : 'text-ink/[0.04]',
        )}
      >
        {ghost}
      </GhostWord>
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <h2
          aria-label={eyebrow}
          className={cn(
            'font-display text-[clamp(2.25rem,5vw,4rem)] font-medium uppercase leading-none tracking-[-0.04em]',
            tone === 'dark' ? 'text-paper' : 'text-ink',
          )}
        >
          <Typewriter text={eyebrow} />
        </h2>
        {right ? (
          <div className={cn('text-sm', tone === 'dark' ? 'text-night-muted' : 'text-muted')}>{right}</div>
        ) : null}
      </div>
    </div>
  );
}
