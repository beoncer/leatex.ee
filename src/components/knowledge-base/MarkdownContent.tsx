import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { slugifyHeading } from '@/lib/knowledge-base'

function plainText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(plainText).join('')
  if (typeof node === 'object' && 'props' in node) {
    return plainText((node as { props?: { children?: ReactNode } }).props?.children)
  }
  return ''
}

export default function MarkdownContent({ content }: { content: string }) {
  const usedIds = new Set<string>()

  const headingId = (children: ReactNode) => {
    const base = slugifyHeading(plainText(children)) || 'section'
    let id = base
    let n = 2
    while (usedIds.has(id)) {
      id = `${base}-${n}`
      n += 1
    }
    usedIds.add(id)
    return id
  }

  return (
    <div className="prose-leatex knowledge-prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 id={headingId(children)} className="scroll-mt-28">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 id={headingId(children)} className="scroll-mt-28">
              {children}
            </h3>
          ),
          a: ({ href, children }) => (
            <a href={href} className="font-medium text-accent underline-offset-2 hover:underline">
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-2xl border border-line">
              <table className="min-w-full border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-line bg-canvas px-3 py-2 font-semibold text-ink">{children}</th>
          ),
          td: ({ children }) => (
            <td className="border-b border-line px-3 py-2 text-ink-soft">{children}</td>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 rounded-2xl border border-line border-l-4 border-l-accent bg-canvas px-5 py-4 text-ink-soft">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
