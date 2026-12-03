'use client'

import { useState } from 'react'

export default function ArticleToc({
  headings,
}: {
  headings: { id: string; text: string; level: 2 | 3 }[]
}) {
  const [open, setOpen] = useState(false)
  if (!headings.length) return null

  const list = (
    <nav aria-label="Sisukord">
      <ol className="space-y-2">
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? 'pl-3' : ''}>
            <a
              href={`#${heading.id}`}
              className="text-sm text-ink-soft underline-offset-2 hover:text-accent hover:underline"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-2xl border border-line bg-white px-4 py-3 text-left text-sm font-semibold text-ink"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Sisukord
          <span aria-hidden>{open ? '−' : '+'}</span>
        </button>
        {open ? <div className="mt-3 rounded-2xl border border-line bg-white p-4">{list}</div> : null}
      </div>
      <div className="hidden lg:block">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Sisukord</p>
        <div className="mt-3">{list}</div>
      </div>
    </>
  )
}
