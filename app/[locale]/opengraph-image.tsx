import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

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
          Available for New Project
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 0.9 }}>
            ALEX RIVERA
          </div>
          <div style={{ fontSize: 34, color: '#707070' }}>UI/UX Designer</div>
        </div>
        <div style={{ fontSize: 22, color: '#707070' }}>alexrivera.design</div>
      </div>
    ),
    size,
  );
}
