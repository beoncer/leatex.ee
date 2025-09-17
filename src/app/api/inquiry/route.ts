import { NextRequest, NextResponse } from 'next/server'
import { sendInquiryEmail, extractProductDetails, createOrderSpecifications, InquiryData } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    console.log('=== INQUIRY API ROUTE START ===')
    console.log('Environment check:', {
      hasResendApiKey: !!process.env.RESEND_API_KEY,
      resendApiKeyLength: process.env.RESEND_API_KEY?.length || 0,
      resendApiKeyPrefix: process.env.RESEND_API_KEY?.substring(0, 5) || 'Not set'
    })
    
    const body = await request.json()
    const { type, ...formData } = body
    
    console.log('Received inquiry:', { type, formData })
    
    // Extract client information
    const clientInfo = {
      name: formData.name || '',
      email: formData.email || '',
      phone: formData.phone || '',
      company: formData.company || '',
      message: formData.message || ''
    }
    
    // Validate required fields
    if (!clientInfo.name || !clientInfo.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }
    
    let inquiryData: InquiryData = {
      client: clientInfo,
      sourcePage: formData.sourcePage || request.headers.get('referer') || 'Unknown'
    }
    
    // Handle different types of inquiries
    if (type === 'product' && formData.product) {
      // Extract product details
      const productDetails = extractProductDetails(formData.product)
      inquiryData.product = productDetails
      
      // Extract order specifications if available
      if (formData.quantity || formData.size || formData.color || formData.printType) {
        const orderSpecs = createOrderSpecifications(
          parseInt(formData.quantity) || 1,
          formData.size,
          formData.color,
          formData.printType,
          formData.printDetails,
          formData.unitPrice,
          formData.printCost
        )
        inquiryData.order = orderSpecs
      }
    }
    
    // Send email
    console.log('About to send email with data:', inquiryData)
    const result = await sendInquiryEmail(inquiryData)
    console.log('Email send result:', result)
    
    if (result.success) {
      console.log('=== INQUIRY API ROUTE SUCCESS ===')
      return NextResponse.json({
        success: true,
        message: 'Inquiry sent successfully',
        messageId: result.messageId
      })
    } else {
      throw new Error('Failed to send email')
    }
    
  } catch (error) {
    console.error('Error processing inquiry:', error)
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      resendApiKey: process.env.RESEND_API_KEY ? 'Present' : 'Missing'
    })
    return NextResponse.json(
      { 
        error: 'Failed to send inquiry. Please try again.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
