# YouTube Trending Videos Web App - Requirements Document

## Project Overview
A React-based web application that displays the top 50 trending videos from each YouTube category using the YouTube Data API v3. The app provides comprehensive video and channel analytics with advanced filtering and sorting capabilities.

## Core Features

### 1. API Integration
- **YouTube Data API v3 Integration**
  - Fetch top 50 videos from each available YouTube category
  - Retrieve video statistics (views, likes, comments)
  - Fetch channel information for each video
- **API Key Management (MVP)**
  - User-provided API key input in the UI
  - Secure storage of API key (local storage with encryption consideration)
  - API key validation and error handling

### 2. Data Display
- **Main Data Table** with the following columns:
  1. **Video ID** - YouTube video identifier
  2. **Video Title** - Title of the video
  3. **Video Link** - Direct link to YouTube video
  4. **Video Duration** - Duration in HH:MM:SS format
  5. **Short** - Boolean (true if ≤ 180 seconds, false otherwise)
  6. **Published** - Video publication date and time (formatted)
  7. **Views** - Number of video views (formatted with K/M/B)
  8. **Likes** - Number of video likes (formatted with K/M/B)
  9. **Comments** - Number of video comments (formatted with K/M/B)
  10. **ER** - Engagement Rate: (Likes + Comments) / Views × 100%
  11. **Channel** - YouTube channel ID
  12. **Channel Title** - Name of the channel
  13. **Subscribers** - Channel subscriber count (formatted with K/M/B)
  14. **Channel Views** - Total channel view count (formatted with K/M/B)
  15. **Views to Subscribers Ratio** - Channel Views / Subscribers
  16. **Channel Created** - Channel creation date (formatted)
  17. **Category** - YouTube video category name
  18. **Channel Link** - Direct link to YouTube channel

### 3. Filtering & Sorting
- **Multi-Column Sorting**
  - Primary and secondary sort options
  - Ascending/descending for each column
  - Visual indicators for active sorts
- **Advanced Filtering**
  - Text-based filters for string columns
  - Range filters for numerical columns
  - Date range filters for date columns
  - Multi-value selection filters (e.g., multiple categories)
  - Boolean filters (Short videos)
- **Filter Persistence**
  - Save filter state in local storage
  - Clear all filters option

### 4. User Interface
- **Responsive Design**
  - Tablet and desktop optimizations
- **Controls**
  - Input to enter API key to access YouTube data API
  - Button to refresh data from YouTube
- **Data Loading States**
  - Loading indicators during API calls
  - Progress indicators for bulk data fetching
- **Error Handling**
  - API key validation errors
  - Network connectivity issues
  - Rate limit exceeded notifications
  - Invalid/expired API key handling

## Technical Specifications

### Frontend Stack
- **React 18+** with functional components and hooks
- **TypeScript** for type safety
- **State Management**: React Context API or Redux Toolkit
- **Styling**: Tailwind CSS or Material-UI
- **Data Grid**: AG-Grid or React Table v8
- **HTTP Client**: Axios with interceptors
- **Date Handling**: date-fns or dayjs

### YouTube Data API Requirements
- **Required API Methods**:
  - `videos/list` - Video details and statistics
  - `channels/list` - Channel information and statistics
  - `videoCategories/list` - Available video categories
  - `search/list` - Finding trending videos by category

### Data Processing
- **Rate Limiting**: Implement request throttling to respect API quotas
- **Data Normalization**: Structure API responses into consistent formats
- **Caching**: Implement smart caching to reduce API calls
- **Batch Processing**: Efficiently handle multiple API requests

## MVP Scope

### Phase 1 (MVP)
- [ ] Basic React app setup with TypeScript
- [ ] API key input and validation
- [ ] Fetch and display videos from one category
- [ ] Basic table with core columns (Video Title, Views, Likes, Channel)
- [ ] Simple text-based filtering
- [ ] Basic sorting (single column)

### Phase 2 (Enhanced)
- [ ] Multi-category data fetching
- [ ] Complete table with all specified columns
- [ ] Advanced filtering (multi-value, range filters)
- [ ] Multi-column sorting
- [ ] Responsive design implementation
- [ ] Loading and error states

### Phase 3 (Optimization)
- [ ] Performance optimizations (virtualization for large datasets)
- [ ] Data export functionality (CSV, JSON)
- [ ] Filter presets and saved searches
- [ ] Data refresh automation
- [ ] Advanced analytics and insights

## Non-Functional Requirements

### Performance
- Initial load time < 3 seconds
- Table rendering for 1000+ rows with smooth scrolling
- Responsive filtering with debounced search

### Security
- API key encryption in local storage
- Input sanitization for all user inputs
- XSS protection

### Usability
- Intuitive filter controls
- Clear visual feedback for user actions
- Accessible design (WCAG 2.1 AA compliance)

## API Considerations

### YouTube Data API Quotas
- Standard quota: 10,000 units per day
- Video list: ~3 units per request
- Channel list: ~1 unit per request
- Estimated daily capacity: ~1,500-2,000 videos with full details

### Error Scenarios
- Invalid API key
- Quota exceeded
- Network timeout
- Invalid video IDs
- Private/deleted videos

## Future Enhancements
- Real-time data updates
- User authentication and personalized views
- Data analytics dashboard
- Export and reporting features
- Integration with other social media platforms
- Trending prediction algorithms

## Development Timeline Estimate
- **Setup & Infrastructure**: 2-3 days
- **API Integration**: 3-4 days
- **Core Table Implementation**: 4-5 days
- **Filtering & Sorting**: 3-4 days
- **UI/UX Polish**: 2-3 days
- **Testing & Bug Fixes**: 2-3 days

**Total Estimated Time**: 16-22 days

## Dependencies & Tools
```json
{
  "react": "^18.x",
  "typescript": "^5.x",
  "axios": "^1.x",
  "react-router-dom": "^6.x",
  "tailwindcss": "^3.x",
  "@tanstack/react-table": "^8.x",
  "date-fns": "^2.x",
  "react-query": "^4.x"
}
```

## Getting Started
1. Set up React TypeScript project
2. Configure YouTube Data API credentials
3. Implement basic API integration
4. Build core table component
5. Add filtering and sorting functionality
6. Implement responsive design
7. Add error handling and loading states
8. Test and optimize performance

---

*This requirements document should be reviewed and approved before development begins. Any changes to scope or requirements should be documented and communicated to all stakeholders.*
