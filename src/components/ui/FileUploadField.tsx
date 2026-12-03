'use client'

import { useRef } from 'react'
import {
  ALLOWED_ATTACHMENT_ACCEPT,
  MAX_ATTACHMENT_COUNT,
  MAX_ATTACHMENT_BYTES,
  formatFileSize,
  isAllowedAttachment,
} from '@/lib/attachments'

type FileUploadFieldProps = {
  files: File[]
  onChange: (files: File[]) => void
  error?: string
  label?: string
  helpText?: string
}

export default function FileUploadField({
  files,
  onChange,
  error,
  label = 'Failid (logo, makett, tehniline joonis)',
  helpText = 'PDF, PNG, JPG, WEBP, SVG, AI, EPS, ZIP, DOC/DOCX jt. Max 3 faili, kuni 4 MB / fail.',
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = (incoming: FileList | null) => {
    if (!incoming?.length) return

    const next = [...files]
    const errors: string[] = []

    Array.from(incoming).forEach((file) => {
      if (next.length >= MAX_ATTACHMENT_COUNT) {
        errors.push(`Lubatud on kuni ${MAX_ATTACHMENT_COUNT} faili.`)
        return
      }
      if (next.some((f) => f.name === file.name && f.size === file.size)) {
        return
      }
      const check = isAllowedAttachment(file)
      if (!check.ok) {
        errors.push(`${file.name}: ${check.error}`)
        return
      }
      next.push(file)
    })

    onChange(next)
    if (errors.length && inputRef.current) {
      inputRef.current.setCustomValidity(errors[0])
      inputRef.current.reportValidity()
      inputRef.current.setCustomValidity('')
    }
    if (inputRef.current) inputRef.current.value = ''
  }

  const removeFile = (index: number) => {
    onChange(files.filter((_, i) => i !== index))
  }

  return (
    <div>
      <label className="field-label">{label}</label>
      <div
        className={`rounded-xl border border-dashed bg-white px-4 py-4 ${
          error ? 'border-red-400' : 'border-line'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ALLOWED_ATTACHMENT_ACCEPT}
          className="block w-full text-sm text-ink-soft file:mr-3 file:rounded-full file:border-0 file:bg-accent-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-accent hover:file:bg-accent/10"
          onChange={(e) => addFiles(e.target.files)}
        />
        <p className="mt-2 text-xs leading-relaxed text-muted">{helpText}</p>

        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${index}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-line bg-canvas px-3 py-2 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">{file.name}</p>
                  <p className="text-xs text-muted">{formatFileSize(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="shrink-0 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Eemalda
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error ? <p className="mt-1.5 text-sm text-red-600">{error}</p> : null}
      <p className="sr-only">
        Max {MAX_ATTACHMENT_COUNT} files, {MAX_ATTACHMENT_BYTES / (1024 * 1024)}MB each
      </p>
    </div>
  )
}
