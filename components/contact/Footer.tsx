import Link from 'next/link';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { LocaleSwitch } from '@/components/layout/LocaleSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-5 py-7 min-[640px]:px-8 min-[920px]:px-12 min-[1024px]:px-[120px]">
      <div className="mx-auto flex max-w-[1180px] min-[1024px]:max-w-none flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-xs text-muted">
            © {year} {site.fullName}. {dictionary.contact.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.icon === 'github' ? '_blank' : undefined}
                rel={social.icon === 'github' ? 'noreferrer' : undefined}
                aria-label={social.label}
                className="group relative inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
              >
                <SocialIcon name={social.icon} size={17} className="transition-transform duration-200 ease-out group-hover:scale-110" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[10px] text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {social.label}
                </span>
              </a>
            ))}
          </div>
          <ThemeToggle dictionary={dictionary} />
          <LocaleSwitch locale={locale} dictionary={dictionary} />
          <Link
            href="#main"
            aria-label={dictionary.common.backToTop}
            className="group relative inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 text-xs text-muted transition-colors hover:bg-panel hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span className="hidden lg:inline">{dictionary.common.backToTop}</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[10px] text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:hidden"
            >
              {dictionary.common.backOnTop}
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}





