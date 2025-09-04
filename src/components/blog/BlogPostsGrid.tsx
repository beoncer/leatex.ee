import Link from 'next/link'
import { BlogPost } from '@/types/blog'

interface BlogPostsGridProps {
  posts: BlogPost[]
  searchTerm: string
  onClearSearch: () => void
}

export default function BlogPostsGrid({ posts, searchTerm, onClearSearch }: BlogPostsGridProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('et-EE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (posts.length > 0) {
    return (
      <>
        <p className="mb-6 text-gray-600">Leitud {posts.length} artiklit</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <Link href={`/blogi/${encodeURIComponent(post.slug)}`} className="block">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{formatDate(post.created_at)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{post.read_time} lugemist</span>
                  </div>
                </div>
                <Link href={`/blogi/${encodeURIComponent(post.slug)}`}>
                  <h2 className="text-xl font-semibold mb-3 hover:text-primary transition-colors break-words">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <Link href={`/blogi/${encodeURIComponent(post.slug)}`}>
                  <span className="text-primary hover:text-primary/80 text-sm font-medium">
                    Loe edasi →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </>
    )
  }

  return (
    <div className="text-center py-20">
      <h3 className="text-xl font-semibold mb-2">Artikleid ei leitud</h3>
      <p className="text-gray-600 mb-6">Proovige muuta otsinguterminit</p>
      <button 
        onClick={onClearSearch}
        className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
      >
        Näita kõiki artikleid
      </button>
    </div>
  )
}
