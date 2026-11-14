import { workExperience } from '@/content/experience';
import { projects } from '@/content/projects';
import type { Dictionary } from '@/content/dictionaries/types';

export function NavLinks({
  dictionary,
  onNavigate,
  variant = 'inline',
}: {
  dictionary: Dictionary;
  onNavigate?: () => void;
  variant?: 'inline' | 'stacked';
}) {
  const stacked = variant === 'stacked';
  const links = [
    { href: '#work', label: dictionary.nav.work, count: projects.length },
    { href: '#experience', label: dictionary.nav.experience, count: workExperience.length },
    { href: '#contact', label: dictionary.nav.contact, count: null },
  ];

  return (
    <div className={stacked ? 'flex flex-col items-start gap-1' : 'flex items-center gap-6'}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={
            stacked
              ? 'inline-flex min-h-11 items-center font-display text-[clamp(2rem,9vw,3.5rem)] font-semibold uppercase leading-[1.05] tracking-[-0.04em] text-ink'
              : 'inline-flex min-h-11 items-center text-sm font-medium text-ink/80 transition-colors hover:text-ink'
          }
        >
          {link.label}
          {link.count !== null ? (
            <span
              className={
                stacked
                  ? 'ml-2 align-super text-[0.32em] font-medium text-ink/60'
                  : 'ml-1 align-super text-[9px] text-ink/70'
              }
            >
              [{String(link.count).padStart(2, '0')}]
            </span>
          ) : null}
        </a>
      ))}
    </div>
  );
}
