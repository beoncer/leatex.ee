import { ImageResponse } from 'next/og'
import { getBlogPost } from '@/lib/blog'

export const runtime = 'edge'
export const alt = 'Leatex blogi'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function BlogOgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  const title = post?.title || 'Leatex blogi'
  const imageUrl = post?.image_url?.startsWith('http') ? post.image_url : null

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#f4f1ec',
          padding: 48,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#fff',
            border: '1px solid #e8e2da',
            padding: 48,
            backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '100%',
              height: '100%',
              background: imageUrl ? 'rgba(244,241,236,0.92)' : 'transparent',
              borderRadius: 16,
              padding: imageUrl ? 24 : 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 14, height: 14, borderRadius: 4, background: '#ea384c' }} />
              <div style={{ fontSize: 28, fontWeight: 700, color: '#1a1a1a' }}>Leatex blogi</div>
            </div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 700,
                color: '#1a1a1a',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                maxWidth: 900,
              }}
            >
              {title}
            </div>
            <div style={{ fontSize: 22, color: '#ea384c', fontWeight: 600 }}>www.leatex.ee</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
