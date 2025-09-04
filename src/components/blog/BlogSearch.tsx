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
    <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
      <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
        <input
          type="text"
          placeholder="Otsi artikleid..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <svg 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </form>
    </div>
  )
}
