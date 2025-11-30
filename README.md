# 🎯 Customer Discovery Platform

A powerful platform that helps small business owners and local shop owners find potential customers by automatically searching across multiple online sources including Google Maps, Facebook, Instagram, LinkedIn, business directories, and websites.

## Features

- **Intelligent Search**: Enter your service description, location, and customer criteria
- **Multi-Source Data**: Searches across Google Maps, Facebook, Instagram, LinkedIn, and business directories
- **Website Analysis**: Automatically checks if businesses have websites and determines if they're outdated
- **Social Media Presence**: Identifies businesses' presence on various social platforms
- **AI-Powered Matching**: Uses AI to evaluate and match businesses with your service needs
- **Detailed Results**: Provides comprehensive customer information including:
  - Business name and owner information
  - Location and contact details
  - Website availability and quality
  - Social media presence
  - Match score and reasons why they need your service

## Example Use Case

**Input:**
- Service: "I am a web designer"
- Location: "Chennai, Tamil Nadu"
- Customer Criteria: "Small shops and business owners who have an outdated website or do not have a website"

**Output:**
The platform searches for local businesses in Chennai, checks their websites, analyzes if they're outdated, verifies their online presence, and provides a detailed list of potential customers with match scores and reasons.

## Tech Stack

- **Frontend**: React.js with modern UI
- **Backend**: Node.js with Express
- **APIs**: Google Maps, Facebook Graph API, LinkedIn API, Instagram API
- **AI**: OpenAI GPT-4 (optional, with fallback to rule-based analysis)
- **Web Scraping**: Cheerio for website analysis

## Quick Start

### Local Development

1. **Install dependencies**
   ```bash
   npm run install-all
   ```

2. **Create `.env` file** (optional - works with mock data without it)
   ```env
   PORT=5000
   GOOGLE_MAPS_API_KEY=your_key_here
   OPENAI_API_KEY=your_key_here
   ```

3. **Run the application**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

### Deployment

**For detailed deployment instructions, see:**
- **[QUICK_START.md](QUICK_START.md)** - Simple step-by-step guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Comprehensive deployment options

**Quick Deploy Options:**
- **Render** (Recommended): Free tier, easy setup, deploys both frontend & backend
- **Railway + Netlify**: Separate deployments for more control
- **Heroku**: Traditional option (paid)

**Note**: The platform works without API keys using mock data for testing!

## API Endpoints

### POST `/api/search`

Search for potential customers.

**Request Body:**
```json
{
  "serviceDescription": "I am a web designer",
  "location": "Chennai, Tamil Nadu",
  "customerCriteria": "Small shops and business owners who have an outdated website or do not have a website"
}
```

**Response:**
```json
{
  "success": true,
  "results": {
    "totalFound": 50,
    "relevantResults": 15,
    "customers": [
      {
        "businessName": "Chennai Electronics Store",
        "ownerName": "Not available",
        "address": "123 Main Street, Chennai",
        "phone": "+91-1234567890",
        "website": "No website",
        "hasWebsite": false,
        "websiteQuality": "none",
        "isOutdated": false,
        "socialMediaPresence": {
          "facebook": true,
          "instagram": false,
          "linkedin": false,
          "maps": true
        },
        "onlinePresenceScore": 50,
        "matchScore": 85,
        "whyTheyNeedService": [
          "Does not have a website",
          "Needs website development or improvement"
        ],
        "verified": false,
        "lastVerified": "2024-01-15T10:30:00.000Z"
      }
    ]
  }
}
```

## How It Works

1. **Input Analysis**: The platform uses AI to understand your service description and customer criteria
2. **Business Search**: Searches Google Maps and business directories for relevant businesses in your location
3. **Data Enrichment**: For each business found:
   - Checks if they have a website
   - Analyzes website quality and determines if it's outdated
   - Searches for social media presence
   - Attempts to find owner information
4. **AI Matching**: Uses AI to evaluate how well each business matches your criteria
5. **Results Display**: Presents a ranked list of potential customers with detailed information

## Configuration

### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Places API
4. Create credentials (API Key)
5. Add the key to your `.env` file

### OpenAI API (Optional)
1. Sign up at [OpenAI](https://platform.openai.com/)
2. Get your API key from the API Keys section
3. Add the key to your `.env` file
4. Note: Without this, the platform uses rule-based analysis (still functional)

## Development

- **Backend only**: `npm run server`
- **Frontend only**: `npm run client`
- **Both**: `npm run dev`

## Limitations

- Without API keys, the platform uses mock data for demonstration
- Some features require paid API access (Google Maps, OpenAI)
- Rate limits may apply to API calls
- Social media APIs require proper authentication and permissions

## Future Enhancements

- Export results to CSV/Excel
- Save search history
- Email notifications for new matches
- Advanced filtering options
- Integration with more data sources
- Real-time updates

## License

MIT

## Support

For issues and questions, please open an issue on the repository.

