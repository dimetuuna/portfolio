import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/dictionaries/types';
import { site } from '@/content/site';

export function JsonLd({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: site.fullName,
      jobTitle: dictionary.hero.role,
      url: site.url,
      email: site.email,
      sameAs: site.socials.map((social) => social.href),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
