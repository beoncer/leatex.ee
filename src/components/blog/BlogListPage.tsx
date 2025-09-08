'use client'

import { useState, useEffect } from 'react'
import { BlogPost, BlogContent } from '@/types/blog'
import { getBlogPosts, getBlogContent } from '@/lib/blog'
import BlogHeroSection from './BlogHeroSection'
import BlogSearch from './BlogSearch'
import BlogPostsGrid from './BlogPostsGrid'
import BlogCTA from './BlogCTA'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'

export default function BlogListPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [content, setContent] = useState<BlogContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    async function fetchData() {
      try {
        const [posts, blogContent] = await Promise.all([
          getBlogPosts(),
          getBlogContent()
        ])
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
  }, [])

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPosts(blogPosts)
    } else {
      const filtered = blogPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredPosts(filtered)
    }
  }, [searchTerm, blogPosts])

  if (loading || !content) {
    return (
      <div className="bg-gray-50 py-16 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-96 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen overflow-x-hidden">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <WorkingBreadcrumb 
          items={[
            { name: 'Avaleht', url: 'https://leatex.ee' },
            { name: 'Blogi', url: 'https://leatex.ee/blogi' }
          ]}
          className="mb-6"
        />
      </div>
      
      {/* Hero Section */}
      <BlogHeroSection content={content} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Search */}
        <BlogSearch 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />

        {/* Blog Posts Grid */}
        <BlogPostsGrid 
          posts={filteredPosts} 
          searchTerm={searchTerm}
          onClearSearch={() => setSearchTerm('')}
        />

        {/* CTA Section */}
        <BlogCTA content={content} />
      </div>
    </div>
  )
}
