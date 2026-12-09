import { hrefPath } from '@/lib/market/config'

/**
 * AI user-agents we explicitly allow for search / citation / grounding.
 * Search and training bots are independent; we allow both for max discovery.
 * Keep path disallows aligned with the `*` rule in robots.ts.
 */
export const AI_CRAWLER_USER_AGENTS = [
  // Search / citation / answer engines
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot-Extended',
  'DuckAssistBot',
  'YouBot',
  // Training / grounding
  'GPTBot',
  'Google-Extended',
  'GoogleOther',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
  'FacebookBot',
] as const

/**
 * Cornerstone pages (Estonian path keys) that get markdown mirrors + Link alternates.
 * Public URLs are resolved via hrefPath() per market.
 */
export const AI_MARKDOWN_ET_PATHS = [
  '/',
  '/tooted',
  '/riidest-kotid',
  '/paberkotid',
  '/nooriga-kotid',
  '/sussikotid',
  '/teadmistebaas',
  '/portfoolio',
  '/meist',
  '/kontakt',
  '/blogi',
] as const

export type AiMarkdownEtPath = (typeof AI_MARKDOWN_ET_PATHS)[number]

export function publicPathForEt(etPath: AiMarkdownEtPath): string {
  return etPath === '/' ? '/' : hrefPath(etPath)
}

export function aiMarkdownPublicPath(etPath: AiMarkdownEtPath): string {
  const pub = publicPathForEt(etPath)
  if (pub === '/') return '/index.md'
  return `${pub}.md`
}

export function isAiMarkdownPublicPathname(pathname: string): AiMarkdownEtPath | null {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/index.md' || normalized === '/.md') return '/'
  if (!normalized.endsWith('.md')) return null
  const bare = normalized.slice(0, -3) || '/'
  for (const et of AI_MARKDOWN_ET_PATHS) {
    if (publicPathForEt(et) === bare) return et
  }
  return null
}

/** RFC 5988 Link values for HTML responses (describedby + markdown alternate). */
export function aiDiscoveryLinkHeaderValues(publicPathname: string): string[] {
  const values = ['</llms.txt>; rel="describedby"']
  const normalized =
    publicPathname.length > 1 && publicPathname.endsWith('/')
      ? publicPathname.replace(/\/+$/, '') || '/'
      : publicPathname || '/'

  let matched: AiMarkdownEtPath | null = null
  for (const et of AI_MARKDOWN_ET_PATHS) {
    if (publicPathForEt(et) === normalized) {
      matched = et
      break
    }
  }
  if (matched) {
    values.push(`<${aiMarkdownPublicPath(matched)}>; rel="alternate"; type="text/markdown"`)
  }
  return values
}
