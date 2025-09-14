import { NextRequest, NextResponse } from 'next/server'

// Simple endpoint that indicates client-side speech synthesis should be used
export async function POST(request: NextRequest) {
  try {
    const { text, agentType } = await request.json()

    if (!text || !agentType) {
      return NextResponse.json(
        { error: 'Text and agentType are required' },
        { status: 400 }
      )
    }

    // Return success to indicate client should use Web Speech API
    return NextResponse.json({ 
      success: true, 
      message: 'Use client-side speech synthesis',
      agentType 
    })
  } catch (error) {
    console.error('Text-to-speech error:', error)
    return NextResponse.json(
      { error: 'Failed to process speech request' },
      { status: 500 }
    )
  }
}