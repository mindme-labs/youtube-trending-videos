// YouTube Data API Types

export interface YouTubeVideo {
  id: string
  title: string
  link: string
  duration: string
  isShort: boolean
  publishedAt: string
  viewCount: number
  likeCount: number
  commentCount: number
  engagementRate: number
  channelId: string
  channelTitle: string
  channelSubscribers: number
  channelViews: number
  viewsToSubscribersRatio: number
  channelCreatedAt: string
  category: string
  channelLink: string
}

export interface YouTubeApiVideo {
  id: string
  snippet: {
    publishedAt: string
    channelId: string
    title: string
    description: string
    thumbnails: {
      default: { url: string; width: number; height: number }
      medium: { url: string; width: number; height: number }
      high: { url: string; width: number; height: number }
    }
    channelTitle: string
    tags?: string[]
    categoryId: string
    liveBroadcastContent: string
  }
  contentDetails: {
    duration: string
  }
  statistics: {
    viewCount: string
    likeCount: string
    dislikeCount?: string
    favoriteCount?: string
    commentCount: string
  }
}

export interface YouTubeApiChannel {
  id: string
  snippet: {
    title: string
    description: string
    customUrl: string
    publishedAt: string
    thumbnails: {
      default: { url: string; width: number; height: number }
      medium: { url: string; width: number; height: number }
      high: { url: string; width: number; height: number }
    }
  }
  statistics: {
    viewCount: string
    subscriberCount: string
    hiddenSubscriberCount?: boolean
    videoCount: string
  }
}

export interface YouTubeCategory {
  id: string
  snippet: {
    channelId: string
    title: string
    assignable: boolean
  }
}

export interface YouTubeApiResponse<T> {
  kind: string
  etag: string
  items: T[]
  nextPageToken?: string
  prevPageToken?: string
  pageInfo: {
    totalResults: number
    resultsPerPage: number
  }
}

export interface FilterState {
  search: string
  category: string[]
  isShort: boolean | null
  minViews: number | null
  maxViews: number | null
  minLikes: number | null
  maxLikes: number | null
  dateFrom: string | null
  dateTo: string | null
}

export interface SortConfig {
  key: keyof YouTubeVideo
  direction: 'asc' | 'desc'
}
