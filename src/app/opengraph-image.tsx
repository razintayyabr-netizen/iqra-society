import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Iqra Society: Quran and education for Rohingya children';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px', background: 'linear-gradient(135deg, #05231a 0%, #0b3d2c 60%, #1d7556 100%)', color: '#fbf8f1' }}>
        <div style={{ fontSize: 30, letterSpacing: 6, textTransform: 'uppercase', color: '#d9b84a' }}>Iqra Society</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, marginTop: 24, maxWidth: 950 }}>Teach a child to read. Light a whole generation.</div>
        <div style={{ fontSize: 32, marginTop: 32, color: 'rgba(251,248,241,0.85)' }}>Quran &amp; education for Rohingya children · Donate by PayPal or card</div>
        <div style={{ fontSize: 28, marginTop: 40, color: '#d9b84a' }}>iqrasociety.in</div>
      </div>
    ),
    size,
  );
}
