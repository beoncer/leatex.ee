import { ReactNode } from 'react'

interface PageShellProps {
  children: ReactNode
  className?: string
}

export default function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <main className={`min-h-screen bg-white ${className}`}>
      <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">{children}</div>
    </main>
  )
}

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}

export function PageHero({ eyebrow, title, description, align = 'left' }: PageHeroProps) {
  return (
    <header className={`mb-8 max-w-3xl md:mb-10 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>
      ) : null}
    </header>
  )
}
