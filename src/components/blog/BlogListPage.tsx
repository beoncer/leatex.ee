'use client'

import { useState, useEffect } from 'react'
import { BlogPost, BlogContent } from '@/types/blog'
import { getBlogPosts, getBlogContent } from '@/lib/blog'
import BlogHeroSection from './BlogHeroSection'
import BlogSearch from './BlogSearch'
import BlogPostsGrid from './BlogPostsGrid'
import BlogCTA from './BlogCTA'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import PageShell from '@/components/ui/PageShell'
import { SITE_URL } from '@/lib/site'

type BlogListPageProps = {
  initialPosts?: BlogPost[]
  initialContent?: BlogContent
}

export default function BlogListPage({ initialPosts, initialContent }: BlogListPageProps) {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialPosts || [])
  const [content, setContent] = useState<BlogContent | null>(initialContent || null)
  const [loading, setLoading] = useState(!initialContent)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(initialPosts || [])

  useEffect(() => {
    if (initialContent) {
      setLoading(false)
      return
    }

    async function fetchData() {
      try {
        const [posts, blogContent] = await Promise.all([getBlogPosts(), getBlogContent()])
        setBlogPosts(posts)
        setContent(blogContent)
        setFilteredPosts(posts)
      } catch (error) {
        console.error('Error fetching blog data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [initialContent])

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPosts(blogPosts)
    } else {
      const filtered = blogPosts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredPosts(filtered)
    }
  }, [searchTerm, blogPosts])

  if (loading || !content) {
    return (
      <PageShell>
        <div className="animate-pulse">
          <div className="mb-6 h-8 w-1/3 rounded bg-canvas" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-canvas" />
            ))}
          </div>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <WorkingBreadcrumb
        items={[
          { name: 'Avaleht', url: SITE_URL },
          { name: 'Blogi', url: `${SITE_URL}/blogi` },
        ]}
      />

      <BlogHeroSection content={content} />

      <BlogSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <BlogPostsGrid
        posts={filteredPosts}
        searchTerm={searchTerm}
        onClearSearch={() => setSearchTerm('')}
      />

      <BlogCTA content={content} />
    </PageShell>
  )
}
