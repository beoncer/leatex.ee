import { buildLlmsTxt } from '@/lib/ai-markdown'

/** Market-aware llms.txt (llmstxt.org). Resolved from NEXT_PUBLIC_MARKET / SITE_URL. */
export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
