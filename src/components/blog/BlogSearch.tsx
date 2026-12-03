'use client'

interface BlogSearchProps {
  searchTerm: string
  onSearchChange: (term: string) => void
}

export default function BlogSearch({ searchTerm, onSearchChange }: BlogSearchProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="mb-8 rounded-2xl border border-line bg-canvas px-4 py-4 md:mb-10 md:px-5">
      <form onSubmit={handleSubmit} className="relative max-w-md">
        <label htmlFor="blog-search" className="field-label">Otsi artikleid</label>
        <div className="relative">
          <input
            id="blog-search"
            type="text"
            placeholder="Otsi artikleid..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="field-input pl-10"
          />
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </form>
    </div>
  )
}
