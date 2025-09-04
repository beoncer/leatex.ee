import Link from 'next/link'
import { BlogContent } from '@/types/blog'

interface BlogCTAProps {
  content: BlogContent
}

export default function BlogCTA({ content }: BlogCTAProps) {
  if (!content.ctaTitle) return null

  return (
    <section className="bg-primary text-white py-12 md:py-16 px-6 md:px-8 rounded-lg mt-16 text-center">
      <h2 className="text-3xl font-bold mb-4 break-words">{content.ctaTitle}</h2>
      {content.ctaSubtitle && <h3 className="text-2xl font-medium mb-6 md:mb-8 break-words">{content.ctaSubtitle}</h3>}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8 max-w-4xl mx-auto">
        {content.ctaPhone && (
          <div className="text-center md:text-left">
            <div className="text-xl font-semibold break-words">{content.ctaPhone}</div>
            {content.ctaPhoneHours && <div className="text-sm opacity-90 break-words">{content.ctaPhoneHours}</div>}
          </div>
        )}
        {content.ctaButton && (
          <Link 
            href="/kontakt"
            className="bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            {content.ctaButton}
          </Link>
        )}
      </div>
    </section>
  )
}
