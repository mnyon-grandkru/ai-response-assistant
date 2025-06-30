export interface LLMResponse {
  text: string;
  error?: string;
}

export interface LLMRequest {
  userProfile: string;
  opportunityDetails: string;
  provider?: 'gemini' | 'openai';
}

export class LLMService {
  private static async callGeminiAPI(request: LLMRequest): Promise<LLMResponse> {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const prompt = `Generate a tailored response based on the following user profile and opportunity details.
User Profile: ${request.userProfile}
Opportunity Details: ${request.opportunityDetails}

Please provide a professional, well-structured response that highlights the user's relevant skills and experience for this opportunity.`;

    const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
    const payload = { contents: chatHistory };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
      }

      const result = await response.json();

      if (result.candidates && result.candidates.length > 0 &&
          result.candidates[0].content && result.candidates[0].content.parts &&
          result.candidates[0].content.parts.length > 0) {
        return { text: result.candidates[0].content.parts[0].text };
      } else {
        throw new Error('No response content from LLM.');
      }
    } catch (error) {
      return {
        text: '',
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  private static async callOpenAIAPI(request: LLMRequest): Promise<LLMResponse> {
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || '';
    const apiUrl = 'https://api.openai.com/v1/chat/completions';

    const prompt = `Generate a tailored response based on the following user profile and opportunity details.
User Profile: ${request.userProfile}
Opportunity Details: ${request.opportunityDetails}

Please provide a professional, well-structured response that highlights the user's relevant skills and experience for this opportunity.`;

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1000,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
      }

      const result = await response.json();

      if (result.choices && result.choices.length > 0) {
        return { text: result.choices[0].message.content };
      } else {
        throw new Error('No response content from LLM.');
      }
    } catch (error) {
      return {
        text: '',
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  static async generateResponse(request: LLMRequest): Promise<LLMResponse> {
    const provider = request.provider || 'gemini';

    switch (provider) {
      case 'gemini':
        return this.callGeminiAPI(request);
      case 'openai':
        return this.callOpenAIAPI(request);
      default:
        return this.callGeminiAPI(request);
    }
  }
}