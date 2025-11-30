# Quick Setup Guide

## Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

## Step 2: Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

# Required for real business searches
GOOGLE_MAPS_API_KEY=your_key_here

# Optional - for AI-powered analysis (works without it using rule-based fallback)
OPENAI_API_KEY=your_key_here

# Optional - for social media searches
FACEBOOK_ACCESS_TOKEN=your_token_here
INSTAGRAM_ACCESS_TOKEN=your_token_here
```

### Getting API Keys:

1. **Google Maps API Key** (Recommended):
   - Go to https://console.cloud.google.com/
   - Create a project
   - Enable "Places API"
   - Create credentials (API Key)
   - Copy the key to `.env`

2. **OpenAI API Key** (Optional):
   - Go to https://platform.openai.com/api-keys
   - Create an API key
   - Copy to `.env`
   - Note: Without this, the platform uses rule-based analysis

## Step 3: Run the Application

```bash
# Run both frontend and backend
npm run dev
```

Or run separately:
```bash
# Backend only (port 5000)
npm run server

# Frontend only (port 3000) - in another terminal
npm run client
```

## Step 4: Access the Platform

Open your browser and go to:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Testing Without API Keys

The platform works without API keys using mock data for demonstration purposes. However, for real searches, you'll need at least the Google Maps API key.

## Example Search

Try this example:
- **Service**: "I am a web designer specializing in modern, responsive websites"
- **Location**: "Chennai, Tamil Nadu"
- **Customer Criteria**: "Small shops and business owners who have an outdated website or do not have a website"

Click "Search for Customers" and see the results!

