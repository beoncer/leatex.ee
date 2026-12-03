export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function extractHeadings(markdown: string) {
  const headings: { id: string; text: string; level: 2 | 3 }[] = []
  const used = new Set<string>()

  for (const line of markdown.split('\n')) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const level = match[1].length as 2 | 3
    const text = match[2].replace(/[#*`]/g, '').trim()
    let id = slugifyHeading(text)
    if (!id) continue
    let suffix = 2
    while (used.has(id)) {
      id = `${slugifyHeading(text)}-${suffix}`
      suffix += 1
    }
    used.add(id)
    headings.push({ id, text, level })
  }

  return headings
}

export function readingTimeMinutes(markdown: string) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`\[\]()!-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
