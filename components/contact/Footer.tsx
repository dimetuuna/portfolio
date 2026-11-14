import Link from 'next/link';
import { site } from '@/content/site';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { LocaleSwitch } from '@/components/layout/LocaleSwitch';

export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-5 py-7 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-xs text-muted">
            © {year} {site.fullName}. {dictionary.contact.rights}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center text-xs text-muted underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
              >
                <SocialIcon name={social.icon} size={17} />
              </a>
            ))}
          </div>
          <LocaleSwitch locale={locale} dictionary={dictionary} />
          <Link
            href="#main"
            className="inline-flex min-h-11 items-center text-xs text-muted underline-offset-4 hover:underline"
          >
            {dictionary.common.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  );
}
