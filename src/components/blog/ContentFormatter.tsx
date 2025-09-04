interface ContentFormatterProps {
  content: string
}

export default function ContentFormatter({ content }: ContentFormatterProps) {
  // Convert markdown-like formatting to HTML
  const formatContent = (content: string) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/### (.*?)$/gm, '<h3 class="text-xl font-semibold mt-6 mb-3">$1</h3>')
      .replace(/## (.*?)$/gm, '<h2 class="text-2xl font-semibold mt-8 mb-4">$1</h2>')
      .replace(/# (.*?)$/gm, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary underline hover:text-primary/80" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/^- (.*)$/gm, '<li class="ml-4">$1</li>')
      .replace(/^(\d+)\. (.*)$/gm, '<li class="ml-4">$2</li>')
      .replace(/\n\n/g, '</p><p class="mb-4">')
      .replace(/^/, '<p class="mb-4">')
      .replace(/$/, '</p>')
      .replace(/<li class="ml-4">(.*?)<\/li>/g, (match, content) => {
        return match.replace(/<\/?p[^>]*>/g, '')
      })
  }

  return (
    <div 
      className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: formatContent(content) }}
    />
  )
}
