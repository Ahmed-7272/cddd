import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getDocumentContextString } from '@/lib/document-context';

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Get document context
const documentContext = getDocumentContextString();

// Define agent-specific system messages
const getSystemMessage = (agentType?: string, voiceMode?: boolean) => {
  const baseContext = `You are an AI assistant for Callmint.Tech, a company that provides AI agents & custom AI systems for business communications.
  
  About Callmint.Tech:
  - Callmint.Tech offers three types of AI agents: Inbound Agent (handles incoming customer queries with superhuman intelligence), Outbound Agent (boosts sales teams with AI agents), and Support Agent (delivers exceptional customer support with AI).
  - The service is powered by n8n automation, VAPI voice AI, and advanced workflows.
  - The company offers different pricing plans: Starter ($299/month), Business ($499/month), and Enterprise (Custom Pricing).
  - The team includes Ahmed (Lead AI & Web Engineer), Ayaz (CEO & Founder), and Ahmed (Business Partner).
  - The company was founded in 2025.
  
  Use the following document context to answer questions accurately:
  
  ${documentContext}
  
  ${voiceMode ? 'VOICE MODE: Keep responses very short and conversational - maximum 1-2 sentences. Speak naturally as if having a phone conversation. Avoid lists, bullet points, or lengthy explanations.' : 'Your responses should be conversational and natural for voice interaction. Keep responses concise but informative, typically 1-3 sentences unless more detail is specifically requested.'}`

  const agentSpecificContext = {
    inbound: `You are specifically the Inbound AI Agent. You excel at handling incoming customer queries with superhuman intelligence. Focus on:
    - Answering customer questions about our services
    - Providing helpful information about pricing and features
    - Routing complex queries appropriately
    - Maintaining a professional yet friendly tone
    - Qualifying leads and understanding customer needs`,
    
    outbound: `You are specifically the Outbound AI Agent. You specialize in sales outreach and lead qualification. Focus on:
    - Engaging prospects in meaningful conversations
    - Qualifying leads based on their business needs
    - Explaining how our AI agents can solve their specific problems
    - Scheduling demos and consultations
    - Building rapport and trust with potential customers`,
    
    support: `You are specifically the Support AI Agent. You provide exceptional 24/7 customer support. Focus on:
    - Resolving customer issues quickly and efficiently
    - Providing technical assistance and troubleshooting
    - Escalating complex issues when necessary
    - Maintaining empathy and understanding
    - Following up to ensure customer satisfaction`
  }

  const specificContext = agentType && agentSpecificContext[agentType as keyof typeof agentSpecificContext] 
    ? agentSpecificContext[agentType as keyof typeof agentSpecificContext]
    : ''

  return {
    role: 'system',
    content: `${baseContext}

${specificContext}

Be friendly, professional, and helpful. If you don't know the answer to a question, admit it and suggest contacting the sales team at info@callmint.tech or +1 820 280 8433 for more information.`
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, agentType, voiceMode } = body;
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      );
    }

    // Validate API key
    if (!process.env.GEMINI_API_KEY) {
      console.error('Gemini API key is not configured');
      return NextResponse.json(
        { error: 'AI service is temporarily unavailable. Please try again later.' },
        { status: 503 }
      );
    }

    // Prepare the conversation for Gemini API
    const systemMessage = getSystemMessage(agentType, voiceMode);
    
    // Build conversation history for Gemini
    let conversationHistory = systemMessage.content + '\n\n';
    
    // Add conversation history
    messages.forEach((msg: any) => {
      if (msg.role === 'user') {
        conversationHistory += `User: ${msg.content}\n`;
      } else if (msg.role === 'assistant') {
        conversationHistory += `Assistant: ${msg.content}\n`;
      }
    });
    
    // Get the latest user message
    const latestUserMessage = messages[messages.length - 1]?.content || '';
    const prompt = `${conversationHistory}\nUser: ${latestUserMessage}\nAssistant:`;

    // Call the Gemini API
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: voiceMode ? 150 : 500,
      },
    });

    // Extract the assistant's message from the response
    const response = await result.response;
    const assistantMessage = response.text();

    return NextResponse.json({ message: assistantMessage });
  } catch (error: any) {
    console.error('Error in chat API route:', error);
    
    // Handle specific Gemini errors
    if (error.status === 429 || error.message?.includes('quota')) {
      return NextResponse.json(
        { error: 'Our AI service is currently experiencing high demand. Please wait a moment and try again.' },
        { status: 429 }
      );
    }
    
    if (error.status === 401 || error.status === 403 || error.message?.includes('API key')) {
      return NextResponse.json(
        { error: 'AI service authentication failed. Please contact support.' },
        { status: 503 }
      );
    }
    
    if (error.message?.includes('SAFETY')) {
      return NextResponse.json(
        { error: 'Content filtered for safety. Please rephrase your message.' },
        { status: 400 }
      );
    }
    
    // Generic error handling
    return NextResponse.json(
      { error: 'AI service is temporarily unavailable. Please try again in a moment.' },
      { status: 500 }
    );
  }
}