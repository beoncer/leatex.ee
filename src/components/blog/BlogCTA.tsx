import Link from 'next/link'
import { BlogContent } from '@/types/blog'
import { hrefPath } from '@/lib/market'

interface BlogCTAProps {
  content: BlogContent
}

export default function BlogCTA({ content }: BlogCTAProps) {
  if (!content.ctaTitle) return null

  return (
    <section className="mt-12 rounded-3xl border border-line bg-canvas px-6 py-10 text-center text-ink md:mt-14 md:px-8 md:py-12">
      <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        {content.ctaTitle}
      </h2>
      {content.ctaSubtitle ? (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
          {content.ctaSubtitle}
        </p>
      ) : null}
      <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        {content.ctaPhone && (
          <div className="text-center sm:text-left">
            <div className="text-base font-semibold text-ink">{content.ctaPhone}</div>
            {content.ctaPhoneHours ? (
              <div className="mt-0.5 text-sm text-muted">{content.ctaPhoneHours}</div>
            ) : null}
          </div>
        )}
        {content.ctaButton && (
          <Link href={hrefPath('/kontakt')} className="btn-primary">
            {content.ctaButton}
          </Link>
        )}
      </div>
    </section>
  )
}
