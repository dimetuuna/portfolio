import { ImageResponse } from 'next/og';
import { site } from '@/content/site';
import { locales } from '@/lib/i18n';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const alt = `${site.fullName} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FDFDFD',
          color: '#0A0909',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, background: '#35C759' }} />
          Open to new projects
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 0.9 }}>
            {site.displayName.toUpperCase()}
          </div>
          <div style={{ fontSize: 34, color: '#707070' }}>Front-end Developer</div>
        </div>
        <div style={{ fontSize: 22, color: '#707070' }}>{new URL(site.url).host}</div>
      </div>
    ),
    size,
  );
}
