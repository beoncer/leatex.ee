import { NextRequest, NextResponse } from 'next/server'
import {
  sendInquiryEmail,
  extractProductDetails,
  createOrderSpecifications,
  InquiryData,
} from '@/lib/email'
import {
  InquiryAttachment,
  isAllowedAttachment,
  MAX_ATTACHMENT_COUNT,
} from '@/lib/attachments'

export const runtime = 'nodejs'

async function parseBody(request: NextRequest): Promise<{
  type: string
  formData: Record<string, any>
  attachments: InquiryAttachment[]
}> {
  const contentType = request.headers.get('content-type') || ''

  if (contentType.includes('multipart/form-data')) {
    const form = await request.formData()
    const type = String(form.get('type') || 'contact')
    const payloadRaw = form.get('payload')
    const formData =
      typeof payloadRaw === 'string' && payloadRaw
        ? JSON.parse(payloadRaw)
        : Object.fromEntries(
            Array.from(form.entries())
              .filter(([key]) => key !== 'files' && key !== 'payload' && key !== 'type')
              .map(([key, value]) => [key, typeof value === 'string' ? value : ''])
          )

    const files = form.getAll('files').filter((value): value is File => value instanceof File)
    if (files.length > MAX_ATTACHMENT_COUNT) {
      throw new Error(`Too many files (max ${MAX_ATTACHMENT_COUNT})`)
    }

    const attachments: InquiryAttachment[] = []
    for (const file of files) {
      const check = isAllowedAttachment(file)
      if (!check.ok) {
        throw new Error(`${file.name}: ${check.error}`)
      }
      const buffer = Buffer.from(await file.arrayBuffer())
      attachments.push({
        filename: file.name,
        contentType: file.type || 'application/octet-stream',
        contentBase64: buffer.toString('base64'),
        size: file.size,
      })
    }

    return { type, formData, attachments }
  }

  const body = await request.json()
  const { type = 'contact', attachments = [], ...formData } = body
  return {
    type,
    formData,
    attachments: Array.isArray(attachments) ? attachments : [],
  }
}

export async function POST(request: NextRequest) {
  try {
    const { type, formData, attachments } = await parseBody(request)

    const clientInfo = {
      name: formData.name || '',
      email: formData.email || '',
      phone: formData.phone || '',
      company: formData.company || '',
      message: formData.message || '',
    }

    if (!clientInfo.name || !clientInfo.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }

    for (const attachment of attachments) {
      const check = isAllowedAttachment({
        name: attachment.filename,
        size: attachment.size || Buffer.from(attachment.contentBase64 || '', 'base64').byteLength,
        type: attachment.contentType,
      })
      if (!check.ok) {
        return NextResponse.json({ error: check.error }, { status: 400 })
      }
    }

    const inquiryData: InquiryData = {
      client: clientInfo,
      sourcePage: formData.sourcePage || request.headers.get('referer') || 'Unknown',
      attachments,
    }

    if (type === 'product' && formData.product) {
      inquiryData.product = extractProductDetails(
        typeof formData.product === 'string' ? JSON.parse(formData.product) : formData.product
      )

      if (formData.quantity || formData.size || formData.color || formData.printType) {
        inquiryData.order = createOrderSpecifications(
          parseInt(formData.quantity) || 1,
          formData.size,
          formData.color,
          formData.printType,
          formData.printDetails,
          formData.unitPrice ? Number(formData.unitPrice) : undefined,
          formData.printCost ? Number(formData.printCost) : undefined
        )
      }
    }

    const result = await sendInquiryEmail(inquiryData)

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Inquiry sent successfully',
        messageId: result.messageId,
      })
    }

    throw new Error('Failed to send email')
  } catch (error) {
    console.error('Error processing inquiry:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to send inquiry. Please try again.',
      },
      { status: 500 }
    )
  }
}
