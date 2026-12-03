import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Leatex – kvaliteetsed kotid ja pakendid'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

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
          background: '#f4f1ec',
          padding: '64px 72px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              background: '#ea384c',
            }}
          />
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: '#1a1a1a',
              letterSpacing: '-0.02em',
            }}
          >
            Leatex
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 900 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: '#1a1a1a',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}
          >
            Kvaliteetsed kotid ja pakendid logoga
          </div>
          <div style={{ fontSize: 28, color: '#5c5650', lineHeight: 1.35 }}>
            Paberkotid, riidest kotid, nööriga kotid ja sussikotid – trükitud sinu brändile.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 24, color: '#ea384c', fontWeight: 600 }}>www.leatex.ee</div>
          <div
            style={{
              display: 'flex',
              background: '#ea384c',
              color: '#fff',
              padding: '12px 22px',
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Küsi pakkumist
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
