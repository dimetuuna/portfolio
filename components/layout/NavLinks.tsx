import { workExperience } from '@/content/experience';
import { projects } from '@/content/projects';
import { services } from '@/content/services';
import type { Dictionary } from '@/content/dictionaries/types';

export function NavLinks({
  dictionary,
  onNavigate,
}: {
  dictionary: Dictionary;
  onNavigate?: () => void;
}) {
  const links = [
    { href: '#work', label: dictionary.nav.work, count: projects.length },
    { href: '#service', label: dictionary.nav.service, count: services.length },
    { href: '#experience', label: dictionary.nav.experience, count: workExperience.length },
    { href: '#contact', label: dictionary.nav.contact, count: null },
  ];

  return (
    <div className="flex items-center gap-6">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="inline-flex min-h-11 items-center text-sm font-medium text-ink/80 transition-colors hover:text-ink"
        >
          {link.label}
          {link.count !== null ? (
            <span className="ml-1 align-super text-[9px] text-ink/70">
              [{String(link.count).padStart(2, '0')}]
            </span>
          ) : null}
        </a>
      ))}
    </div>
  );
}
