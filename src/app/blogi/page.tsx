import { Metadata } from 'next'
import BlogListPage from '@/components/blog/BlogListPage'
import { getBlogListPageData } from '@/lib/pageData'
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { content } = await getBlogListPageData()
    const rawTitle = (content.header || 'Blogi')
      .replace(/\s*\|\s*Leatex\s*$/i, '')
      .replace(/\s*-\s*Leatex\s*$/i, '')
      .trim()
    const title =
      rawTitle.length > 50
        ? 'Blogi – nõuanded kottidest ja pakenditest'
        : rawTitle
    const rawDescription =
      content.description ||
      'Uurige meie blogi, et saada teadmisi trükikvaliteedi, pakendidisaini ja brändimise kohta.'
    const description =
      rawDescription.length > 155
        ? `${rawDescription.slice(0, 154).replace(/\s+\S*$/, '').trim()}…`
        : rawDescription
    const canonical = `${SITE_URL}/blogi`

    return {
      title: { absolute: `${title} | Leatex` },
      description,
      keywords: 'blogi, trükkimine, pakendid, brändimine, Estonia',
      openGraph: {
        title: `${title} | Leatex`,
        description,
        url: canonical,
        siteName: 'Leatex',
        locale: 'et_EE',
        type: 'website',
        images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [DEFAULT_OG_IMAGE],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      alternates: {
        canonical,
        languages: { et: canonical, 'x-default': canonical },
      },
    }
  } catch {
    const canonical = `${SITE_URL}/blogi`
    return {
      title: 'Blogi',
      description: 'Uurige meie blogi, et saada teadmisi trükikvaliteedi, pakendidisaini ja brändimise kohta.',
      alternates: { canonical },
    }
  }
}

export default async function BlogPage() {
  const { posts, content } = await getBlogListPageData()
  return (
    <main>
      <BlogListPage initialPosts={posts} initialContent={content} />
    </main>
  )
}
