'use client';

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import {
  setUserProfile,
  setOpportunityDetails,
  generateStart,
  generateSuccess,
  generateError,
  clearResponse,
} from '@/features/aiAssistant/aiAssistantSlice';
import {
  Sparkles,
  X,
  Loader2,
  User,
  Briefcase,
  MessageSquare,
  Download,
  Copy
} from 'lucide-react';

const AIAssistant: React.FC = () => {
  const dispatch = useAppDispatch();
  const { userProfile, opportunityDetails, generatedResponse, isLoading, error } = useAppSelector(
    (state) => state.aiAssistant
  );
  const [selectedUserId, setSelectedUserId] = useState('user1');
  const [selectedProvider, setSelectedProvider] = useState<'gemini' | 'openai'>('gemini');

  // Load user profile from API
  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const response = await fetch(`/api/user-profile?userId=${selectedUserId}`);
        if (response.ok) {
          const data = await response.json();
          dispatch(setUserProfile(data.profile));
        }
      } catch (error) {
        console.error('Error loading user profile:', error);
      }
    };

    loadUserProfile();
  }, [selectedUserId, dispatch]);

  const generateResponse = async () => {
    if (!userProfile || !opportunityDetails) return;

    dispatch(generateStart());

    try {
      const response = await fetch('/api/generate-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile,
          opportunityDetails,
          provider: selectedProvider
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate response');
      }

      const result = await response.json();
      dispatch(generateSuccess(result.response));
    } catch (error) {
      dispatch(generateError(error instanceof Error ? error.message : 'Unknown error occurred'));
    }
  };

  const copyToClipboard = async () => {
    if (generatedResponse) {
      try {
        await navigator.clipboard.writeText(generatedResponse);
        // You could add a toast notification here
      } catch (error) {
        console.error('Failed to copy text:', error);
      }
    }
  };

  const downloadResponse = () => {
    if (generatedResponse) {
      const blob = new Blob([generatedResponse], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ai-response.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-5xl border border-gray-200">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">
              AI Response Assistant
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Generate tailored responses using AI powered by {selectedProvider === 'gemini' ? 'Google Gemini' : 'OpenAI'}
          </p>
        </div>

        {/* Provider Selection */}
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            AI Provider:
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                value="gemini"
                checked={selectedProvider === 'gemini'}
                onChange={(e) => setSelectedProvider(e.target.value as 'gemini')}
                className="mr-2"
              />
              Google Gemini
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="openai"
                checked={selectedProvider === 'openai'}
                onChange={(e) => setSelectedProvider(e.target.value as 'openai')}
                className="mr-2"
              />
              OpenAI GPT
            </label>
          </div>
        </div>

        {/* User Profile Selection */}
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            Select User Profile:
          </label>
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          >
            <option value="user1">John Doe - Senior Software Developer</option>
            <option value="user2">Jane Smith - Frontend Engineer</option>
          </select>
        </div>

        {/* User Profile Input */}
        <div className="mb-6">
          <label htmlFor="userProfile" className="block text-gray-700 text-sm font-semibold mb-2 flex items-center">
            <User className="w-4 h-4 mr-2" />
            Your Profile Data:
          </label>
          <textarea
            id="userProfile"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out resize-y min-h-[120px] font-mono text-sm"
            placeholder="Your skills, experience, company values, past achievements..."
            value={userProfile}
            onChange={(e) => dispatch(setUserProfile(e.target.value))}
          />
        </div>

        {/* Opportunity Details Input */}
        <div className="mb-6">
          <label htmlFor="opportunityDetails" className="block text-gray-700 text-sm font-semibold mb-2 flex items-center">
            <Briefcase className="w-4 h-4 mr-2" />
            Opportunity Details:
          </label>
          <textarea
            id="opportunityDetails"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out resize-y min-h-[150px] font-mono text-sm"
            placeholder="Job description, client requirements, project scope, key challenges..."
            value={opportunityDetails}
            onChange={(e) => dispatch(setOpportunityDetails(e.target.value))}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mb-6">
          <button
            onClick={generateResponse}
            disabled={isLoading || !userProfile || !opportunityDetails}
            className={`flex items-center px-8 py-4 rounded-lg text-white font-semibold transition duration-300 ease-in-out transform hover:scale-105 ${
              isLoading || !userProfile || !opportunityDetails
                ? 'bg-blue-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 shadow-lg'
            }`}
          >
            {isLoading ? (
              <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
            ) : (
              <Sparkles className="w-5 h-5 mr-2" />
            )}
            {isLoading ? 'Generating...' : 'Generate Response'}
          </button>
          <button
            onClick={() => dispatch(clearResponse())}
            className="flex items-center px-8 py-4 rounded-lg bg-gray-200 text-gray-700 font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-300 shadow-md"
          >
            <X className="w-5 h-5 mr-2" />
            Clear
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        {/* Response Display */}
        {generatedResponse && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200 shadow-inner">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-blue-800 flex items-center">
                <MessageSquare className="w-6 h-6 mr-2 text-blue-600" />
                Generated Response:
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition duration-200"
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </button>
                <button
                  onClick={downloadResponse}
                  className="flex items-center px-3 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition duration-200"
                  title="Download as text file"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </button>
              </div>
            </div>
            <div className="bg-white p-4 rounded-md border border-blue-100">
              <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">{generatedResponse}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;