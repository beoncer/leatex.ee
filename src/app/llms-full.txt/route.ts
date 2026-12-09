import { buildLlmsFullTxt } from '@/lib/ai-markdown'

/** Fuller LLM digest for agents that want one large context fetch. */
export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
