'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BlogPost } from '@/types/blog'
import { getBlogPost } from '@/lib/blog'
import ContentFormatter from './ContentFormatter'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import PageShell from '@/components/ui/PageShell'
import { SITE_URL } from '@/lib/site'

interface BlogPostPageProps {
  slug: string
  initialPost?: BlogPost | null
}

export default function BlogPostPage({ slug, initialPost }: BlogPostPageProps) {
  const [blogPost, setBlogPost] = useState<BlogPost | null>(initialPost ?? null)
  const [loading, setLoading] = useState(initialPost === undefined)

  useEffect(() => {
    if (initialPost !== undefined) {
      setLoading(false)
      return
    }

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
  }, [slug, initialPost])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('et-EE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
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
      } catch {
        // cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href)
      alert('Link kopeeritud lõikelauale')
    }
  }

  if (loading) {
    return (
      <PageShell>
        <div className="mx-auto max-w-3xl animate-pulse">
          <div className="mb-6 h-6 w-1/3 rounded bg-canvas" />
          <div className="mb-6 h-64 rounded-2xl bg-canvas" />
          <div className="mb-4 h-8 w-3/4 rounded bg-canvas" />
          <div className="space-y-3">
            <div className="h-4 rounded bg-canvas" />
            <div className="h-4 w-5/6 rounded bg-canvas" />
            <div className="h-4 w-4/6 rounded bg-canvas" />
          </div>
        </div>
      </PageShell>
    )
  }

  if (!blogPost) {
    return (
      <PageShell>
        <div className="py-16 text-center">
          <h2 className="text-2xl font-semibold text-ink">Artiklit ei leitud</h2>
          <p className="mt-3 text-sm text-ink-soft">Kahjuks ei õnnestunud seda artiklit leida.</p>
          <Link href="/blogi" className="btn-primary mt-6 inline-flex">
            Tagasi blogisse
          </Link>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl">
        <WorkingBreadcrumb
          items={[
            { name: 'Avaleht', url: SITE_URL },
            { name: 'Blogi', url: `${SITE_URL}/blogi` },
            { name: blogPost.title, url: `${SITE_URL}/blogi/${blogPost.slug}` },
          ]}
        />

        <Link
          href="/blogi"
          className="mb-6 inline-flex items-center text-sm font-medium text-muted hover:text-accent"
        >
          ← Tagasi blogisse
        </Link>

        <article>
          {blogPost.image_url && (
            <div className="mb-6 overflow-hidden rounded-2xl border border-line bg-canvas md:mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blogPost.image_url}
                alt={blogPost.title}
                className="h-56 w-full object-cover md:h-80"
              />
            </div>
          )}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <time className="text-sm text-muted" dateTime={blogPost.created_at}>
              {formatDate(blogPost.created_at)}
            </time>
            <button
              type="button"
              onClick={handleShare}
              className="text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Jaga
            </button>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {blogPost.title}
          </h1>

          {blogPost.excerpt ? (
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {blogPost.excerpt}
            </p>
          ) : null}

          <div className="prose-leatex mt-8">
            <ContentFormatter content={blogPost.content} />
          </div>
        </article>
      </div>
    </PageShell>
  )
}
