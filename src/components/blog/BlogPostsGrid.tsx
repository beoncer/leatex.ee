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
        <p className="mb-5 text-sm text-muted">
          Leitud {posts.length} artiklit
          {searchTerm ? ` otsingule „${searchTerm}“` : ''}
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className="card-lift overflow-hidden rounded-2xl border border-line bg-white"
            >
              <Link href={`/blogi/${encodeURIComponent(post.slug)}`} className="block">
                <div className="aspect-[16/10] overflow-hidden bg-canvas">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>
              <div className="p-5">
                <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span>{formatDate(post.created_at)}</span>
                  <span aria-hidden>·</span>
                  <span>{post.read_time} lugemist</span>
                </div>
                <Link href={`/blogi/${encodeURIComponent(post.slug)}`}>
                  <h2 className="text-base font-semibold text-ink hover:text-accent">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blogi/${encodeURIComponent(post.slug)}`}
                  className="mt-4 inline-block text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Loe edasi →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </>
    )
  }

  return (
    <div className="rounded-2xl border border-line bg-canvas py-16 text-center">
      <h3 className="text-lg font-semibold text-ink">Artikleid ei leitud</h3>
      <p className="mt-2 text-sm text-ink-soft">Proovige muuta otsinguterminit</p>
      <button
        onClick={onClearSearch}
        className="btn-primary mt-6"
      >
        Näita kõiki artikleid
      </button>
    </div>
  )
}
