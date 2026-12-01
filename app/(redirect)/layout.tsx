import type { Metadata } from 'next';
import { getDictionary } from '@/content/dictionaries';
import { site } from '@/content/site';
import { OG_IMAGE } from '@/lib/seo';
import '../globals.css';

const description = getDictionary('en').meta.description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Pablo Bermejo',
  description,
  alternates: { canonical: '/en/' },
  openGraph: {
    type: 'website',
    url: '/en/',
    siteName: site.fullName,
    title: 'Pablo Bermejo',
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pablo Bermejo',
    description,
    images: [OG_IMAGE.url],
  },
};

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
