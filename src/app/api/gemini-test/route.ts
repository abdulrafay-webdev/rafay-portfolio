import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: NextRequest) {
  try {
    // Validate API key exists
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: 'GEMINI_API_KEY is not configured',
          hint: 'Check your .env.local file',
        },
        { status: 500 }
      );
    }

    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(apiKey);
    // Use gemini-2.5-flash (latest 2.5 Flash model)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Send test prompt
    const testPrompt = 'Hello Gemini! Introduce yourself in one short sentence.';
    const result = await model.generateContent(testPrompt);
    const response = await result.response;
    const text = response.text();

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Gemini API connection successful!',
      testPrompt: testPrompt,
      response: text,
      model: 'gemini-pro',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Gemini API Test Error:', error);

    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes('API_KEY_INVALID')) {
        return NextResponse.json(
          {
            success: false,
            error: 'Invalid API key',
            hint: 'Check your GEMINI_API_KEY in .env.local',
          },
          { status: 401 }
        );
      }

      if (error.message.includes('quota')) {
        return NextResponse.json(
          {
            success: false,
            error: 'API quota exceeded',
            hint: 'Check your Google AI Studio quota limits',
          },
          { status: 429 }
        );
      }
    }

    // Generic error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to connect to Gemini API',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Also support GET for easy browser testing
export async function GET() {
  return NextResponse.json({
    message: 'Gemini API Test Endpoint',
    method: 'POST',
    usage: 'Send a POST request to this endpoint to test the API',
    example: 'curl -X POST http://localhost:3000/api/gemini-test',
  });
}
