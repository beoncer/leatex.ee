import { Resend } from 'resend'
import type { InquiryAttachment } from '@/lib/attachments'
import { formatFileSize } from '@/lib/attachments'

const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

export interface ClientInfo {
  name: string
  email: string
  phone?: string
  company?: string
  message?: string
}

export interface ProductDetails {
  name: string
  model?: string
  category: string
  description?: string
  basePrice?: number
  material?: string
  dimensions?: string
  weight?: string
  certifications?: string[]
}

export interface OrderSpecifications {
  quantity: number
  size?: string
  color?: string
  printType?: 'with_print' | 'without_print'
  printDetails?: string
  unitPrice?: number
  totalPrice?: number
  printCost?: number
}

export interface InquiryData {
  client: ClientInfo
  product?: ProductDetails
  order?: OrderSpecifications
  sourcePage?: string
  attachments?: InquiryAttachment[]
}

export async function sendInquiryEmail(data: InquiryData) {
  try {
    if (!resend) {
      throw new Error('Resend API key is not configured')
    }
    
    const { client, product, order, sourcePage, attachments = [] } = data
    
    // Generate subject line
    const subject = product 
      ? `New Inquiry from ${client.name} - ${product.name}${product.model ? ` (${product.model})` : ''}`
      : `New Inquiry from ${client.name} - General Contact`
    
    // Generate email content
    const emailContent = generateEmailContent(data)
    
    // Send email with proper headers for Reply-To functionality
    const emailData: Parameters<typeof resend.emails.send>[0] = {
      from: 'Leatex <noreply@leatex.ee>',
      to: ['pavel@leatex.ee'],
      replyTo: client.email,
      subject,
      html: emailContent,
    }

    if (attachments.length > 0) {
      emailData.attachments = attachments.map((file) => ({
        filename: file.filename,
        content: Buffer.from(file.contentBase64, 'base64'),
        contentType: file.contentType,
      }))
    }
    
    const result = await resend.emails.send(emailData)
    
    if (result.error) {
      throw new Error(`Resend API error: ${JSON.stringify(result.error)}`)
    }
    
    if (!result.data) {
      throw new Error('No data returned from Resend API')
    }
    
    return { success: true, messageId: result.data.id }
    
  } catch (error) {
    console.error('Error in sendInquiryEmail:', error)
    throw error
  }
}

function generateEmailContent(data: InquiryData): string {
  const { client, product, order, sourcePage, attachments = [] } = data
  const timestamp = new Date().toLocaleString('et-EE', {
    timeZone: 'Europe/Tallinn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
  
  let content = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background-color: #ea384c; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .section { margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
        .section h3 { color: #ea384c; margin-bottom: 10px; }
        .field { margin-bottom: 8px; }
        .field strong { display: inline-block; width: 120px; }
        .product-details { background-color: #f9f9f9; padding: 15px; border-radius: 5px; }
        .order-specs { background-color: #e8f4fd; padding: 15px; border-radius: 5px; }
        .footer { background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Leatex - New Inquiry</h1>
      </div>
      
      <div class="content">
        <div class="section">
          <h3>👤 CLIENT INFORMATION</h3>
          <div class="field"><strong>Name:</strong> ${client.name}</div>
          <div class="field"><strong>Email:</strong> ${client.email}</div>
          ${client.phone ? `<div class="field"><strong>Phone:</strong> ${client.phone}</div>` : ''}
          ${client.company ? `<div class="field"><strong>Company:</strong> ${client.company}</div>` : ''}
          ${client.message ? `<div class="field"><strong>Message:</strong><br>${client.message.replace(/\n/g, '<br>')}</div>` : ''}
        </div>
  `
  
  if (product) {
    content += `
        <div class="section">
          <h3>📦 PRODUCT DETAILS</h3>
          <div class="product-details">
            <div class="field"><strong>Product:</strong> ${product.name}</div>
            ${product.model ? `<div class="field"><strong>Model:</strong> ${product.model}</div>` : ''}
            <div class="field"><strong>Category:</strong> ${product.category}</div>
            ${product.description ? `<div class="field"><strong>Description:</strong><br>${product.description}</div>` : ''}
            ${product.basePrice ? `<div class="field"><strong>Base Price:</strong> ${product.basePrice} EUR</div>` : ''}
            ${product.material ? `<div class="field"><strong>Material:</strong> ${product.material}</div>` : ''}
            ${product.dimensions ? `<div class="field"><strong>Dimensions:</strong> ${product.dimensions}</div>` : ''}
            ${product.weight ? `<div class="field"><strong>Weight:</strong> ${product.weight}</div>` : ''}
            ${product.certifications && product.certifications.length > 0 ? 
              `<div class="field"><strong>Certifications:</strong> ${product.certifications.join(', ')}</div>` : ''}
          </div>
        </div>
    `
  }
  
  if (order) {
    content += `
        <div class="section">
          <h3>🛒 ORDER SPECIFICATIONS</h3>
          <div class="order-specs">
            <div class="field"><strong>Quantity:</strong> ${order.quantity}</div>
            ${order.size ? `<div class="field"><strong>Size:</strong> ${order.size}</div>` : ''}
            ${order.color ? `<div class="field"><strong>Color:</strong> ${order.color}</div>` : ''}
            ${order.printType ? `<div class="field"><strong>Print Type:</strong> ${order.printType === 'with_print' ? 'With Print' : 'Without Print'}</div>` : ''}
            ${order.printDetails ? `<div class="field"><strong>Print Details:</strong> ${order.printDetails}</div>` : ''}
            ${order.unitPrice ? `<div class="field"><strong>Unit Price:</strong> ${order.unitPrice} EUR</div>` : ''}
            ${order.totalPrice ? `<div class="field"><strong>Total Price:</strong> ${order.totalPrice} EUR</div>` : ''}
            ${order.printCost ? `<div class="field"><strong>Print Cost:</strong> ${order.printCost} EUR</div>` : ''}
          </div>
        </div>
    `
  }
  
  if (attachments.length > 0) {
    content += `
        <div class="section">
          <h3>ATTACHMENTS</h3>
          <ul>
            ${attachments
              .map(
                (file) =>
                  `<li><strong>${file.filename}</strong> (${formatFileSize(file.size)}) — ${file.contentType}</li>`
              )
              .join('')}
          </ul>
          <p>Files are attached to this email.</p>
        </div>
    `
  }

  content += `
        <div class="section">
          <h3>TIMESTAMP</h3>
          <div class="field"><strong>Inquiry Date:</strong> ${timestamp}</div>
          ${sourcePage ? `<div class="field"><strong>Source Page:</strong> ${sourcePage}</div>` : ''}
        </div>
      </div>
      
      <div class="footer">
        <p>This inquiry was automatically generated from the Leatex website.</p>
        <p>Reply directly to this email to respond to the client.</p>
      </div>
    </body>
    </html>
  `
  
  return content
}

// Helper function to extract product details from product data
export function extractProductDetails(product: any): ProductDetails {
  return {
    name: product.name || 'Unknown Product',
    model: product.model,
    category: product.type || 'General',
    description: product.description,
    basePrice: product.base_price,
    material: product.material,
    dimensions: product.dimensions,
    weight: product.weight,
    certifications: product.badges || []
  }
}

// Helper function to create order specifications
export function createOrderSpecifications(
  quantity: number,
  size?: string,
  color?: string,
  printType?: 'with_print' | 'without_print',
  printDetails?: string,
  unitPrice?: number,
  printCost?: number
): OrderSpecifications {
  const totalPrice = unitPrice ? unitPrice * quantity : undefined
  
  return {
    quantity,
    size,
    color,
    printType,
    printDetails,
    unitPrice,
    totalPrice,
    printCost
  }
}
