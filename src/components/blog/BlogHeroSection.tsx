import { BlogContent } from '@/types/blog'

interface BlogHeroSectionProps {
  content: BlogContent
}

export default function BlogHeroSection({ content }: BlogHeroSectionProps) {
  return (
    <header className="mb-8 max-w-3xl md:mb-10">
      <p className="section-eyebrow">Blogi</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
        {content.headerHighlight && content.header.includes(content.headerHighlight) ? (
          <>
            {content.header.split(content.headerHighlight)[0]}
            <span className="text-accent">{content.headerHighlight}</span>
            {content.header.split(content.headerHighlight)[1]}
          </>
        ) : (
          content.header
        )}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
        {content.description}
      </p>
    </header>
  )
}
