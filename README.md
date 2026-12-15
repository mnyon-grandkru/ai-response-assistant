# AI Response Assistant

A modern Next.js application that generates tailored responses using AI powered by Google Gemini and OpenAI. Built with TypeScript, Redux Toolkit, and Tailwind CSS.

## Features

- 🤖 **Multi-AI Provider Support**: Switch between Google Gemini and OpenAI GPT
- 👤 **User Profile Management**: Pre-populated user profiles with database integration
- 📝 **Dynamic Response Generation**: Generate tailored responses based on user profile and opportunity details
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 📱 **Mobile-Friendly**: Fully responsive across all devices
- 🔄 **State Management**: Robust Redux Toolkit integration
- 📋 **Copy & Download**: Easy response sharing and downloading
- ⚡ **Performance Optimized**: Built with Next.js for optimal performance

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Icons**: Lucide React
- **AI Providers**: Google Gemini 2.0 Flash, OpenAI GPT-3.5-turbo

## Getting Started

### Prerequisites

- Node.js 20+ (Tailwind 4.3 needs it)
- npm or yarn
- API keys for Google Gemini and/or OpenAI

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai_integrations_react_nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # AI Provider API Keys
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
   ```

   **Get API Keys:**
   - **Google Gemini**: Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - **OpenAI**: Visit [OpenAI Platform](https://platform.openai.com/api-keys)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── generate-response/  # AI response generation
│   │   └── user-profile/       # User profile data
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with Redux Provider
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── AIAssistant.tsx   # Main AI assistant component
│   └── Providers.tsx     # Redux Provider wrapper
├── features/             # Redux Toolkit features
│   └── aiAssistant/      # AI assistant state management
│       └── aiAssistantSlice.ts
└── lib/                  # Utilities and configurations
    ├── hooks.ts          # Typed Redux hooks
    ├── llmApi.ts         # LLM API service
    └── store.ts          # Redux store configuration
```

## Usage

1. **Select AI Provider**: Choose between Google Gemini or OpenAI GPT
2. **Select User Profile**: Pick from pre-configured user profiles
3. **Review Profile Data**: The selected profile will be automatically loaded
4. **Enter Opportunity Details**: Describe the job, project, or opportunity
5. **Generate Response**: Click "Generate Response" to create a tailored response
6. **Copy or Download**: Use the copy/download buttons to save your response

## API Endpoints

### POST `/api/generate-response`
Generates AI responses using the selected provider.

**Request Body:**
```json
{
  "userProfile": "string",
  "opportunityDetails": "string",
  "provider": "gemini" | "openai"
}
```

**Response:**
```json
{
  "response": "Generated response text"
}
```

### GET `/api/user-profile?userId=user1`
Fetches user profile data.

**Response:**
```json
{
  "profile": "Formatted profile string",
  "rawProfile": {
    "id": "user1",
    "name": "John Doe",
    "title": "Senior Software Developer",
    "skills": ["React", "Next.js", "TypeScript"],
    "experience": "5+ years in full-stack development",
    "achievements": ["Led development of 3 major web applications"],
    "companyValues": ["Innovation", "Collaboration"],
    "education": "BS Computer Science"
  }
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New AI Providers

1. Extend the `LLMService` class in `src/lib/llmApi.ts`
2. Add the new provider to the `LLMRequest` interface
3. Update the provider selection in the UI component

### Adding New User Profiles

1. Add profile data to the `mockUserProfiles` object in `src/app/api/user-profile/route.ts`
2. Update the profile selection dropdown in `src/components/AIAssistant.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
