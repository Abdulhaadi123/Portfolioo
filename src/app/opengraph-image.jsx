import { ImageResponse } from 'next/og';

export const alt = 'Abdul Hadi — MERN Stack Developer & AI Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          color: 'white',
          background:
            'radial-gradient(circle at 15% 10%, rgba(124,58,237,0.55), transparent 55%), radial-gradient(circle at 90% 90%, rgba(6,182,212,0.40), transparent 50%), #050811',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 96,
            height: 96,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 44,
            fontWeight: 800,
            background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
          }}
        >
          AH
        </div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, marginTop: 36 }}>Abdul Hadi</div>
        <div style={{ display: 'flex', fontSize: 38, color: '#a5b4fc', marginTop: 12 }}>
          MERN Stack Developer · AI Engineer
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#94a3b8', marginTop: 28 }}>
          Web apps · Mobile apps · RAG pipelines · AI agents
        </div>
      </div>
    ),
    size
  );
}
