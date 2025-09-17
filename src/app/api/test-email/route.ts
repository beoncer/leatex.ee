import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const resendApiKey = process.env.RESEND_API_KEY
    
    return NextResponse.json({
      status: 'API Key Check - Updated',
      hasApiKey: !!resendApiKey,
      apiKeyLength: resendApiKey ? resendApiKey.length : 0,
      apiKeyPrefix: resendApiKey ? resendApiKey.substring(0, 10) + '...' : 'Not set',
      environment: process.env.NODE_ENV
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Test failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
