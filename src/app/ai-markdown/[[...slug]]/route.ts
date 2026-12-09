import { NextResponse } from 'next/server'
import {
  AI_MARKDOWN_ET_PATHS,
  isAiMarkdownPublicPathname,
  type AiMarkdownEtPath,
} from '@/lib/ai-crawlers'
import { buildAiMarkdown } from '@/lib/ai-markdown'
import { hrefPath } from '@/lib/market'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ slug?: string[] }> }

function resolvePath(slug: string[] | undefined): AiMarkdownEtPath | null {
  if (!slug || slug.length === 0) return '/'
  const publicPath = `/${slug.join('/')}`
  // Match as if request was /path.md rewritten to /ai-markdown/path
  const asMd = `${publicPath}.md`
  const fromMd = isAiMarkdownPublicPathname(asMd)
  if (fromMd) return fromMd

  // Also accept ET keys directly (internal rewrite safety)
  for (const et of AI_MARKDOWN_ET_PATHS) {
    if (et === publicPath || hrefPath(et) === publicPath) return et
  }
  return null
}

export async function GET(_req: Request, ctx: Ctx) {
  const { slug } = await ctx.params
  const path = resolvePath(slug)
  if (!path) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const body = buildAiMarkdown(path)
  if (!body) {
    return new NextResponse('Not Found', { status: 404 })
  }

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      Link: '</llms.txt>; rel="describedby"',
    },
  })
}
