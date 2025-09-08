'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BlogPost } from '@/types/blog'
import { getBlogPost } from '@/lib/blog'
import ContentFormatter from './ContentFormatter'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'

interface BlogPostPageProps {
  slug: string
}

export default function BlogPostPage({ slug }: BlogPostPageProps) {
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchBlogPost() {
      try {
        const post = await getBlogPost(slug)
        setBlogPost(post)
      } catch (error) {
        console.error('Error fetching blog post:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogPost()
  }, [slug])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('et-EE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blogPost?.title,
          text: blogPost?.excerpt,
          url: window.location.href,
        })
      } catch (err) {
        // User cancelled sharing
      }
    } else {
      // Fallback to copying URL
      await navigator.clipboard.writeText(window.location.href)
      alert('Link kopeeritud lõikelauale')
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="h-64 bg-gray-200 rounded mb-6"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!blogPost) {
    return (
      <div className="bg-gray-50 py-10">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Artiklit ei leitud</h2>
          <p className="text-gray-600 mb-8">Kahjuks ei õnnestunud seda artiklit leida.</p>
          <Link 
            href="/blogi"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Tagasi blogisse
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Enhanced Breadcrumb Navigation with Schema */}
        <WorkingBreadcrumb 
          items={[
            { name: 'Avaleht', url: 'https://leatex.ee' },
            { name: 'Blogi', url: 'https://leatex.ee/blogi' },
            { name: blogPost.title, url: `https://leatex.ee/blogi/${blogPost.slug}` }
          ]}
          className="mb-6"
        />
        
        {/* Back Button */}
        <Link 
          href="/blogi" 
          className="inline-flex items-center text-gray-600 hover:text-primary mb-8"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Tagasi blogisse
        </Link>

        {/* Article Header */}
        <article className="bg-white rounded-lg shadow-sm overflow-hidden">
          {blogPost.image_url && (
            <div className="h-64 md:h-96 overflow-hidden">
              <img 
                src={blogPost.image_url}
                alt={blogPost.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="p-6 md:p-8">
            {/* Meta Info */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{formatDate(blogPost.created_at)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{blogPost.read_time} lugemist</span>
                </div>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                Jaga
              </button>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold mb-6">{blogPost.title}</h1>

            {/* Excerpt */}
            <div className="text-lg text-gray-600 mb-8 font-medium leading-relaxed">
              {blogPost.excerpt}
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
              <ContentFormatter content={blogPost.content} />
            </div>
          </div>
        </article>

        {/* CTA Section */}
        <section className="bg-primary text-white py-12 px-8 rounded-lg mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Küsimusi artikli kohta?</h2>
          <h3 className="text-xl font-medium mb-6">Võtke meiega ühendust!</h3>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <div>
              <div className="text-lg font-semibold">+372 5919 7172</div>
              <div className="text-sm opacity-90">Ootame kõnet tööpäeviti 9.00-17.00</div>
            </div>
            <Link 
              href="/kontakt"
              className="bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Võta ühendust
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
