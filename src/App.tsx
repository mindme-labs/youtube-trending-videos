import { useState, useEffect } from 'react'
import { ApiKeyInput } from './components/ApiKeyInput'
import { VideoTable } from './components/VideoTable'
import { YouTubeVideo } from './types/youtube'
import youtubeApiService from './services/youtubeApi'
import { RefreshCw, Youtube } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

function App() {
  const [apiKey, setApiKey] = useState<string>('')
  const [isApiKeySet, setIsApiKeySet] = useState(false)

  // Load API key from localStorage on component mount
  useEffect(() => {
    const storedApiKey = localStorage.getItem('youtube_api_key')
    if (storedApiKey) {
      setApiKey(storedApiKey)
      youtubeApiService.setApiKey(storedApiKey)
      setIsApiKeySet(true)
    }
  }, [])

  const handleApiKeySet = (key: string) => {
    setApiKey(key)
    setIsApiKeySet(true)
  }

  const {
    data: videos = [],
    isLoading,
    error,
    refetch,
    isFetching
  } = useQuery<YouTubeVideo[]>({
    queryKey: ['trending-videos'],
    queryFn: () => youtubeApiService.getAllTrendingVideos(),
    enabled: isApiKeySet,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })

  const handleRefresh = () => {
    refetch()
  }

  const handleResetApiKey = () => {
    localStorage.removeItem('youtube_api_key')
    setApiKey('')
    setIsApiKeySet(false)
  }

  if (!isApiKeySet) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Youtube className="h-12 w-12 text-red-600 mr-3" />
              <h1 className="text-4xl font-bold text-gray-800">YouTube Trending Videos</h1>
            </div>
            <p className="text-xl text-gray-600">
              Discover the top 50 trending videos from each YouTube category
            </p>
          </div>
          <ApiKeyInput onApiKeySet={handleApiKeySet} currentApiKey={apiKey} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Youtube className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">YouTube Trending Videos</h1>
                <p className="text-sm text-gray-600">
                  {videos.length} videos across all categories
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                disabled={isLoading || isFetching}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${(isLoading || isFetching) ? 'animate-spin' : ''}`} />
                {isLoading || isFetching ? 'Refreshing...' : 'Refresh'}
              </button>
              <button
                onClick={handleResetApiKey}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Change API Key
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="text-red-800 font-medium mb-2">Error Loading Videos</h3>
            <p className="text-red-700 text-sm">
              {error instanceof Error ? error.message : 'Failed to load trending videos'}
            </p>
            <button
              onClick={handleRefresh}
              className="mt-2 text-red-600 hover:text-red-800 text-sm underline"
            >
              Try again
            </button>
          </div>
        )}

        {isLoading && !videos.length ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <RefreshCw className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">Loading Trending Videos</h3>
              <p className="text-gray-600">
                Fetching videos from all YouTube categories...
              </p>
            </div>
          </div>
        ) : (
          <VideoTable videos={videos} />
        )}
      </div>
    </div>
  )
}

export default App
