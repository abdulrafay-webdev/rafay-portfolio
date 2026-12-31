import { NextRequest, NextResponse } from 'next/server';
import { createChatStream, getSSEHeaders } from '@/lib/gemini/stream';
import { getFormattedAIContext } from '@/lib/sanity/aiContext';
import { AIMode } from '@/types/gemini';

// Simple in-memory rate limiting (for production, use Redis/Upstash)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const limit = rateLimitMap.get(ip);

  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 }); // 60 requests per minute
    return { allowed: true, remaining: 59 };
  }

  if (limit.count >= 60) {
    return { allowed: false, remaining: 0 };
  }

  limit.count++;
  return { allowed: true, remaining: 60 - limit.count };
}

function getClientIP(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIP = getClientIP(request);
    const rateLimit = checkRateLimit(clientIP);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded. Please try again in a minute.',
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { message, mode } = body as { message: string; mode: AIMode };

    // Validate request
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        {
          success: false,
          error: 'Message is required and must be a string',
        },
        { status: 400 }
      );
    }

    if (!mode || !['business', 'technical'].includes(mode)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Mode must be either "business" or "technical"',
        },
        { status: 400 }
      );
    }

    // Fetch AI context from Sanity
    const context = await getFormattedAIContext(undefined, mode);

    // Create streaming response
    const stream = await createChatStream({
      message,
      mode,
      context: {
        businessSummary: mode === 'business' ? context : undefined,
        technicalSummary: mode === 'technical' ? context : undefined,
      },
    });

    // Return streaming response
    return new Response(stream, {
      headers: getSSEHeaders(),
    });
  } catch (error) {
    console.error('AI Chat API Error:', error);

    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes('API_KEY_INVALID') || error.message.includes('401')) {
        return NextResponse.json(
          {
            success: false,
            error: 'Invalid API key',
            hint: 'Check your GEMINI_API_KEY in .env.local',
          },
          { status: 401 }
        );
      }

      if (error.message.includes('quota') || error.message.includes('429')) {
        return NextResponse.json(
          {
            success: false,
            error: 'API quota exceeded',
            hint: 'Try again in a few moments',
          },
          { status: 429 }
        );
      }
    }

    // Generic error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process AI request',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// GET handler for documentation
export async function GET() {
  return NextResponse.json({
    endpoint: '/api/ai/chat',
    method: 'POST',
    description: 'AI Chat endpoint with streaming responses',
    usage: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: {
        message: 'string (required)',
        mode: '"business" | "technical" (required)',
      },
    },
    example: `curl -X POST http://localhost:3000/api/ai/chat \\
  -H "Content-Type: application/json" \\
  -d '{"message":"Hello!","mode":"business"}'`,
  });
}
