import { ImageResponse } from 'next/og'
import { createClient } from '@supabase/supabase-js'

export const runtime = 'edge'
export const alt = 'Leatex toode'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

function processImageUrl(url?: string | null) {
  if (!url) return null
  if (url.startsWith('products/')) {
    return `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${url.replace('products/', '')}`
  }
  if (url.startsWith('http')) return url
  return null
}

export default async function ProductOgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { data: product } = await supabase
    .from('products')
    .select('name, image_url, image')
    .eq('slug', slug)
    .maybeSingle()

  const imageUrl = processImageUrl(product?.image_url || product?.image)
  const title = product?.name || 'Leatex toode'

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
            width: '100%',
            height: '100%',
            borderRadius: 24,
            background: '#ffffff',
            border: '1px solid #e8e2da',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: '48%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#f4f1ec',
              padding: 32,
            }}
          >
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt=""
                width={420}
                height={420}
                style={{ objectFit: 'contain' }}
              />
            ) : (
              <div style={{ fontSize: 28, color: '#ea384c', fontWeight: 700 }}>Leatex</div>
            )}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '52%',
              padding: 40,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 14, height: 14, borderRadius: 4, background: '#ea384c' }} />
              <div style={{ fontSize: 28, fontWeight: 700, color: '#1a1a1a' }}>Leatex</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 700,
                  color: '#1a1a1a',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                }}
              >
                {title}
              </div>
              <div style={{ fontSize: 24, color: '#5c5650' }}>Kvaliteetsed kotid logoga</div>
            </div>
            <div style={{ fontSize: 22, color: '#ea384c', fontWeight: 600 }}>www.leatex.ee</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
