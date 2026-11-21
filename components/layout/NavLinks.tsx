import type { Dictionary } from '@/content/dictionaries/types';
import { cn } from '@/lib/cn';

export function NavLinks({
  dictionary,
  onNavigate,
  variant = 'inline',
  tone = 'light',
}: {
  dictionary: Dictionary;
  onNavigate?: () => void;
  variant?: 'inline' | 'stacked';
  tone?: 'light' | 'dark';
}) {
  const stacked = variant === 'stacked';
  const links = [
    { href: '#work', label: dictionary.nav.work },
    { href: '#experience', label: dictionary.nav.experience },
    { href: '#contact', label: dictionary.nav.contact },
  ];

  return (
    <div className={stacked ? 'flex flex-col items-start gap-1' : 'flex items-center gap-6'}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          data-section={link.href.slice(1)}
          className={cn(
            stacked
              ? 'inline-flex min-h-11 items-center font-display text-[clamp(2rem,9vw,3.5rem)] font-semibold uppercase leading-[1.05] tracking-[-0.04em] text-ink'
              : 'inline-flex min-h-11 items-center text-sm font-medium transition-colors',
            !stacked && (tone === 'dark' ? 'text-paper/80 hover:text-paper' : 'text-ink/80 hover:text-ink'),
          )}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
