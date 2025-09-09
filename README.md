# YouTube Trending Videos Web App

A React-based web application that displays the top 50 trending videos from each YouTube category using the YouTube Data API v3. Features comprehensive video and channel analytics with advanced filtering and sorting capabilities.

## Features

- **YouTube Data API Integration**: Fetches trending videos from all available categories
- **Comprehensive Data Display**: Shows 18+ columns of video and channel information
- **Advanced Filtering**: Text search, category filters, video type filters
- **Multi-Column Sorting**: Sort by any column in ascending or descending order
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-Time Data**: Refresh data on demand with API quota management
- **Secure API Key Management**: User-provided API key with validation

## Data Columns

The application displays the following information for each video:

1. **Video ID** - YouTube video identifier
2. **Video Title** - Title with clickable link to video
3. **Video Link** - Direct YouTube link
4. **Video Duration** - Duration in HH:MM:SS format
5. **Short** - Whether video is ≤ 180 seconds
6. **Published** - Publication date
7. **Views** - View count (formatted: K/M/B)
8. **Likes** - Like count (formatted: K/M/B)
9. **Comments** - Comment count (formatted: K/M/B)
10. **ER (%)** - Engagement Rate: (Likes + Comments) / Views × 100%
11. **Channel** - YouTube channel ID
12. **Channel Title** - Channel name with link
13. **Subscribers** - Channel subscriber count
14. **Channel Views** - Total channel view count
15. **Views to Subscribers Ratio** - Channel performance metric
16. **Channel Created** - Channel creation date
17. **Category** - YouTube video category
18. **Channel Link** - Direct link to channel

## Prerequisites

- Node.js 18+ 
- npm or yarn
- YouTube Data API v3 key from [Google Cloud Console](https://console.developers.google.com/)

## Quick Start

1. **Clone and Install**:
   ```bash
   git clone <repository-url>
   cd "youtube trending videos"
   npm install
   ```

2. **Get YouTube Data API Key**:
   - Go to [Google Cloud Console](https://console.developers.google.com/)
   - Create a new project or select existing one
   - Enable YouTube Data API v3
   - Create credentials (API Key)
   - Copy your API key

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   - Navigate to `http://localhost:3000`
   - Enter your YouTube Data API key when prompted
   - Click "Validate & Set API Key"
   - Start exploring trending videos!

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Usage & Quotas

### YouTube Data API Quotas
- **Standard Quota**: 10,000 units per day
- **Video List Request**: ~3 units per request
- **Channel List Request**: ~1 unit per request
- **Estimated Daily Capacity**: ~1,500-2,000 videos with full details

### API Endpoints Used
- `videos/list` - Video details and statistics
- `channels/list` - Channel information and statistics  
- `videoCategories/list` - Available video categories

## Technical Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Data Grid**: TanStack React Table v8
- **HTTP Client**: Axios
- **State Management**: React Query (TanStack Query)
- **Date Handling**: date-fns
- **Icons**: Lucide React
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/           # React components
│   ├── ApiKeyInput.tsx  # API key management
│   └── VideoTable.tsx   # Main data table
├── services/            # External services
│   └── youtubeApi.ts   # YouTube API integration
├── types/               # TypeScript definitions
│   └── youtube.ts      # API and app types
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Usage Tips

### Getting Your API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project or select existing
3. Navigate to "APIs & Services" > "Library"
4. Search for and enable "YouTube Data API v3"
5. Go to "Credentials" > "Create Credentials" > "API Key"
6. Copy your API key for use in the application

### Filtering & Sorting
- **Global Search**: Use the search box to filter across all columns
- **Column Sorting**: Click column headers to sort (click again to reverse)
- **Category Filter**: Use the filters panel to filter by specific categories
- **Video Type**: Filter between short videos (≤180s) and longer content
- **Channel Filter**: Search for specific channels

### Performance Notes
- Initial load fetches data from all YouTube categories
- Data is cached for 5 minutes to minimize API usage
- Use the refresh button to get latest trending videos
- Filtering and sorting happen client-side for instant results

## Troubleshooting

### Common Issues

**"Invalid API key" Error**:
- Verify your API key is correct
- Ensure YouTube Data API v3 is enabled in Google Cloud Console
- Check if your API key has proper permissions

**"API quota exceeded" Error**:
- You've reached the daily 10,000 unit limit
- Wait until quota resets (midnight Pacific Time)
- Consider optimizing requests or getting quota increase

**No videos loading**:
- Check your internet connection
- Verify API key is valid
- Try refreshing the data

### Rate Limiting
The application implements smart rate limiting to respect YouTube API quotas:
- Caches responses for 5 minutes
- Batches channel information requests
- Shows progress during data loading

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with YouTube Data API v3
- Uses TanStack React Table for data management
- Styled with Tailwind CSS
- Icons by Lucide React
