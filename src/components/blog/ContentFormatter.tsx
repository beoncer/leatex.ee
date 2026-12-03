interface ContentFormatterProps {
  content: string
}

export default function ContentFormatter({ content }: ContentFormatterProps) {
  const formatContent = (content: string) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/### (.*?)$/gm, '<h3 class="mt-6 mb-3 text-lg font-semibold text-ink">$1</h3>')
      .replace(/## (.*?)$/gm, '<h2>$1</h2>')
      .replace(/# (.*?)$/gm, '<h2>$1</h2>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="font-medium text-accent hover:text-accent-hover" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/^- (.*)$/gm, '<li>$1</li>')
      .replace(/^(\d+)\. (.*)$/gm, '<li>$2</li>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^/, '<p>')
      .replace(/$/, '</p>')
      .replace(/<li>(.*?)<\/li>/g, (match) => {
        return match.replace(/<\/?p[^>]*>/g, '')
      })
  }

  return (
    <div
      dangerouslySetInnerHTML={{ __html: formatContent(content) }}
    />
  )
}
