import React, { useState } from 'react'
import { Key, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import youtubeApiService from '../services/youtubeApi'

interface ApiKeyInputProps {
  onApiKeySet: (apiKey: string) => void
  currentApiKey?: string
}

export const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ onApiKeySet, currentApiKey }) => {
  const [apiKey, setApiKey] = useState(currentApiKey || '')
  const [isValidating, setIsValidating] = useState(false)
  const [validationStatus, setValidationStatus] = useState<'idle' | 'valid' | 'invalid'>('idle')
  const [error, setError] = useState<string>('')

  const handleValidateAndSet = async () => {
    if (!apiKey.trim()) {
      setError('Please enter an API key')
      setValidationStatus('invalid')
      return
    }

    setIsValidating(true)
    setError('')
    setValidationStatus('idle')

    try {
      youtubeApiService.setApiKey(apiKey.trim())
      const isValid = await youtubeApiService.validateApiKey()
      
      if (isValid) {
        setValidationStatus('valid')
        onApiKeySet(apiKey.trim())
        // Store in localStorage for persistence
        localStorage.setItem('youtube_api_key', apiKey.trim())
      } else {
        setValidationStatus('invalid')
        setError('Invalid API key. Please check your key and try again.')
      }
    } catch (err: any) {
      setValidationStatus('invalid')
      setError(err.message || 'Failed to validate API key')
    } finally {
      setIsValidating(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setApiKey(e.target.value)
    setValidationStatus('idle')
    setError('')
  }

  const getStatusIcon = () => {
    if (isValidating) {
      return <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
    }
    if (validationStatus === 'valid') {
      return <CheckCircle className="h-5 w-5 text-green-500" />
    }
    if (validationStatus === 'invalid') {
      return <AlertCircle className="h-5 w-5 text-red-500" />
    }
    return <Key className="h-5 w-5 text-gray-400" />
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">YouTube Data API Configuration</h2>
        <p className="text-gray-600 mb-4">
          Enter your YouTube Data API v3 key to fetch trending videos. You can get your API key from the{' '}
          <a 
            href="https://console.developers.google.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Google Cloud Console
          </a>.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="api-key" className="block text-sm font-medium text-gray-700 mb-2">
            YouTube Data API Key
          </label>
          <div className="relative">
            <input
              id="api-key"
              type="text"
              value={apiKey}
              onChange={handleInputChange}
              placeholder="Enter your YouTube Data API key..."
              className={`w-full px-4 py-3 pr-12 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                validationStatus === 'valid' 
                  ? 'border-green-500 focus:ring-green-500' 
                  : validationStatus === 'invalid'
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              disabled={isValidating}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {getStatusIcon()}
            </div>
          </div>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
            {error}
          </div>
        )}

        {validationStatus === 'valid' && (
          <div className="text-green-600 text-sm bg-green-50 p-3 rounded-md">
            API key validated successfully! You can now fetch trending videos.
          </div>
        )}

        <button
          onClick={handleValidateAndSet}
          disabled={isValidating || !apiKey.trim()}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            isValidating || !apiKey.trim()
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isValidating ? (
            <span className="flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Validating...
            </span>
          ) : (
            'Validate & Set API Key'
          )}
        </button>
      </div>
    </div>
  )
}
