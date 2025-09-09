import axios from 'axios'
import {
  YouTubeApiResponse,
  YouTubeApiVideo,
  YouTubeApiChannel,
  YouTubeCategory,
  YouTubeVideo
} from '../types/youtube'

const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3'

class YouTubeApiService {
  private apiKey: string | null = null

  setApiKey(apiKey: string) {
    this.apiKey = apiKey
  }

  getApiKey(): string | null {
    return this.apiKey
  }

  private async makeRequest<T>(endpoint: string, params: Record<string, any>): Promise<T> {
    if (!this.apiKey) {
      throw new Error('API key is required')
    }

    try {
      const response = await axios.get(`${YOUTUBE_API_BASE_URL}${endpoint}`, {
        params: {
          key: this.apiKey,
          ...params
        }
      })
      return response.data
    } catch (error: any) {
      if (error.response?.status === 400) {
        throw new Error('Invalid API key or request parameters')
      } else if (error.response?.status === 403) {
        throw new Error('API quota exceeded or access forbidden')
      } else if (error.response?.status === 404) {
        throw new Error('Requested resource not found')
      } else {
        throw new Error('Failed to fetch data from YouTube API')
      }
    }
  }

  async validateApiKey(): Promise<boolean> {
    try {
      await this.makeRequest('/videos', {
        part: 'snippet',
        chart: 'mostPopular',
        maxResults: 1
      })
      return true
    } catch {
      return false
    }
  }

  async getVideoCategories(): Promise<YouTubeCategory[]> {
    const response: YouTubeApiResponse<YouTubeCategory> = await this.makeRequest('/videoCategories', {
      part: 'snippet',
      regionCode: 'US'
    })
    
    return response.items.filter(category => category.snippet.assignable)
  }

  async getTrendingVideos(categoryId?: string, maxResults: number = 50): Promise<YouTubeApiVideo[]> {
    const response: YouTubeApiResponse<YouTubeApiVideo> = await this.makeRequest('/videos', {
      part: 'snippet,contentDetails,statistics',
      chart: 'mostPopular',
      regionCode: 'US',
      maxResults,
      ...(categoryId && { videoCategoryId: categoryId })
    })
    
    return response.items
  }

  async getChannelDetails(channelIds: string[]): Promise<YouTubeApiChannel[]> {
    if (channelIds.length === 0) return []
    
    const response: YouTubeApiResponse<YouTubeApiChannel> = await this.makeRequest('/channels', {
      part: 'snippet,statistics',
      id: channelIds.join(',')
    })
    
    return response.items
  }

  private parseDuration(duration: string): number {
    // Parse ISO 8601 duration (PT1H2M10S) to seconds
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
    if (!match) return 0
    
    const hours = parseInt(match[1] || '0', 10)
    const minutes = parseInt(match[2] || '0', 10)
    const seconds = parseInt(match[3] || '0', 10)
    
    return hours * 3600 + minutes * 60 + seconds
  }

  private formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
    } else {
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
    }
  }


  async getAllTrendingVideos(): Promise<YouTubeVideo[]> {
    try {
      // First get categories
      const categories = await this.getVideoCategories()
      const allVideos: YouTubeVideo[] = []
      
      // Get trending videos for each category
      for (const category of categories) {
        try {
          const videos = await this.getTrendingVideos(category.id, 50)
          const channelIds = [...new Set(videos.map(video => video.snippet.channelId))]
          const channels = await this.getChannelDetails(channelIds)
          
          const channelMap = new Map(channels.map(channel => [channel.id, channel]))
          
          const processedVideos = videos.map(video => {
            const channel = channelMap.get(video.snippet.channelId)
            const durationSeconds = this.parseDuration(video.contentDetails.duration)
            const views = parseInt(video.statistics.viewCount || '0')
            const likes = parseInt(video.statistics.likeCount || '0')
            const comments = parseInt(video.statistics.commentCount || '0')
            const channelViews = parseInt(channel?.statistics.viewCount || '0')
            const channelSubs = parseInt(channel?.statistics.subscriberCount || '0')
            
            const engagementRate = views > 0 ? ((likes + comments) / views) * 100 : 0
            const viewsToSubscribersRatio = channelSubs > 0 ? channelViews / channelSubs : 0
            
            return {
              id: video.id,
              title: video.snippet.title,
              link: `https://www.youtube.com/watch?v=${video.id}`,
              duration: this.formatDuration(durationSeconds),
              isShort: durationSeconds <= 180,
              publishedAt: video.snippet.publishedAt,
              viewCount: views,
              likeCount: likes,
              commentCount: comments,
              engagementRate: parseFloat(engagementRate.toFixed(2)),
              channelId: video.snippet.channelId,
              channelTitle: video.snippet.channelTitle,
              channelSubscribers: channelSubs,
              channelViews: channelViews,
              viewsToSubscribersRatio: parseFloat(viewsToSubscribersRatio.toFixed(2)),
              channelCreatedAt: channel?.snippet.publishedAt || '',
              category: category.snippet.title,
              channelLink: `https://www.youtube.com/channel/${video.snippet.channelId}`
            } as YouTubeVideo
          })
          
          allVideos.push(...processedVideos)
        } catch (error) {
          console.warn(`Failed to fetch videos for category ${category.snippet.title}:`, error)
        }
      }
      
      // Remove duplicates based on video ID
      const uniqueVideos = allVideos.filter((video, index, self) => 
        index === self.findIndex(v => v.id === video.id)
      )
      
      return uniqueVideos
    } catch (error) {
      console.error('Failed to fetch trending videos:', error)
      throw error
    }
  }
}

export const youtubeApiService = new YouTubeApiService()
export default youtubeApiService
