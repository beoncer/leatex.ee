export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  'pdf',
  'png',
  'jpg',
  'jpeg',
  'webp',
  'gif',
  'svg',
  'tif',
  'tiff',
  'heic',
  'heif',
  'ai',
  'eps',
  'psd',
  'zip',
  'rar',
  'doc',
  'docx',
  'xls',
  'xlsx',
] as const

export const ALLOWED_ATTACHMENT_ACCEPT = ALLOWED_ATTACHMENT_EXTENSIONS.map(
  (ext) => `.${ext}`
).join(',')

export const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024 // 4 MB (hosting/email safe)
export const MAX_ATTACHMENT_COUNT = 3

export type InquiryAttachment = {
  filename: string
  contentType: string
  contentBase64: string
  size: number
}

export function getFileExtension(filename: string) {
  const parts = filename.toLowerCase().split('.')
  return parts.length > 1 ? parts[parts.length - 1] : ''
}

export function isAllowedAttachment(file: { name: string; size: number; type?: string }) {
  const ext = getFileExtension(file.name)
  if (!ALLOWED_ATTACHMENT_EXTENSIONS.includes(ext as (typeof ALLOWED_ATTACHMENT_EXTENSIONS)[number])) {
    return { ok: false as const, error: `Failitüüp .${ext || '?'} ei ole lubatud.` }
  }
  if (file.size <= 0) {
    return { ok: false as const, error: 'Tühi fail ei ole lubatud.' }
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return { ok: false as const, error: `Fail on liiga suur (max ${MAX_ATTACHMENT_BYTES / (1024 * 1024)} MB).` }
  }
  return { ok: true as const }
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export async function fileToAttachment(file: File): Promise<InquiryAttachment> {
  const buffer = await file.arrayBuffer()
  const bytes = new Uint8Array(buffer)
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }

  return {
    filename: file.name,
    contentType: file.type || 'application/octet-stream',
    contentBase64: btoa(binary),
    size: file.size,
  }
}
