'use client'

import Image, { ImageLoaderProps } from 'next/image'
import { useState } from 'react'

type SmartImageProps = {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  sizes?: string
  priority?: boolean
  quality?: number
  objectFit?: 'cover' | 'contain'
}

const PLACEHOLDER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="100%" height="100%" fill="#f7f2f3"/></svg>`
  )

const SUPABASE_HOST = 'ixotpxliaerkzjznyipi.supabase.co'

function normalizeSrc(src: string) {
  if (!src) return ''
  if (src.startsWith('products/')) {
    return `https://${SUPABASE_HOST}/storage/v1/object/public/products/${src.replace('products/', '')}`
  }
  return src
}

/** Prefer Supabase image render API so originals are resized at the CDN. */
function toSupabaseRenderUrl(src: string, width: number, quality: number) {
  try {
    const url = new URL(src)
    if (url.hostname !== SUPABASE_HOST) return src

    const objectPrefix = '/storage/v1/object/public/'
    const renderPrefix = '/storage/v1/render/image/public/'

    if (url.pathname.startsWith(objectPrefix)) {
      url.pathname = url.pathname.replace(objectPrefix, renderPrefix)
    } else if (!url.pathname.startsWith(renderPrefix)) {
      return src
    }

    url.searchParams.set('width', String(Math.min(Math.max(width, 64), 1600)))
    url.searchParams.set('quality', String(quality))
    url.searchParams.set('resize', 'contain')
    return url.toString()
  } catch {
    return src
  }
}

function supabaseLoader({ src, width, quality }: ImageLoaderProps) {
  return toSupabaseRenderUrl(src, width, quality || 60)
}

function useSupabaseLoader(src: string) {
  try {
    return new URL(src).hostname === SUPABASE_HOST
  } catch {
    return false
  }
}

export default function SmartImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className = '',
  sizes = '(max-width: 768px) 50vw, 25vw',
  priority = false,
  quality = 60,
  objectFit = 'cover',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false)
  const resolved = normalizeSrc(src)
  const supabase = useSupabaseLoader(resolved)

  if (!resolved || failed) {
    return (
      <div
        className={`bg-canvas ${className}`}
        style={!fill && width && height ? { width, height } : undefined}
        aria-hidden
      />
    )
  }

  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover'
  const shared = {
    alt,
    sizes,
    quality,
    priority,
    placeholder: 'blur' as const,
    blurDataURL: PLACEHOLDER,
    className: `${fitClass} ${className}`,
    onError: () => setFailed(true),
    ...(supabase ? { loader: supabaseLoader, unoptimized: false } : {}),
  }

  if (fill) {
    return <Image src={resolved} fill {...shared} />
  }

  return (
    <Image
      src={resolved}
      width={width || 600}
      height={height || 600}
      {...shared}
    />
  )
}
