import { NextRequest, NextResponse } from 'next/server';
import { LLMService } from '@/lib/llmApi';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userProfile, opportunityDetails, provider } = body;

    if (!userProfile || !opportunityDetails) {
      return NextResponse.json(
        { error: 'User profile and opportunity details are required' },
        { status: 400 }
      );
    }

    const result = await LLMService.generateResponse({
      userProfile,
      opportunityDetails,
      provider: provider || 'gemini'
    });

    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({ response: result.text });
  } catch (error) {
    console.error('Error generating response:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}