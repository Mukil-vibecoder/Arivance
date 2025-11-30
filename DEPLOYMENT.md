# Deployment Guide

This platform has two parts:
1. **Backend** (Node.js/Express API) - needs a server
2. **Frontend** (React app) - can be deployed as static files

## Option 1: Deploy Both Together (Recommended for Beginners)

### Using Render (Free Tier Available)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to https://render.com
   - Sign up/login
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: customer-discovery-platform
     - **Environment**: Node
     - **Build Command**: `npm install && cd client && npm install && npm run build`
     - **Start Command**: `npm start`
     - **Environment Variables**: Add your API keys from `.env`
   - Click "Create Web Service"

3. **Update the build script** in `package.json`:
   ```json
   "scripts": {
     "start": "node server/index.js",
     "build": "cd client && npm install && npm run build"
   }
   ```

### Using Railway (Free Trial)

1. Push code to GitHub
2. Go to https://railway.app
3. Click "New Project" → "Deploy from GitHub"
4. Select your repository
5. Add environment variables
6. Railway auto-detects Node.js and deploys

### Using Heroku (Paid, but has free alternatives)

1. Install Heroku CLI
2. Create `Procfile` in root:
   ```
   web: node server/index.js
   ```
3. Deploy:
   ```bash
   heroku create your-app-name
   git push heroku main
   heroku config:set GOOGLE_MAPS_API_KEY=your_key
   ```

## Option 2: Separate Deployments (More Control)

### Frontend → Netlify/Vercel
### Backend → Railway/Render/Heroku

#### Step 1: Deploy Backend

**Using Render:**
1. Create new "Web Service" on Render
2. Connect GitHub repo
3. Set:
   - Root Directory: `server` (or keep root)
   - Build Command: `npm install`
   - Start Command: `node index.js`
   - Port: 5000
4. Add environment variables
5. Note the backend URL (e.g., `https://your-backend.onrender.com`)

#### Step 2: Deploy Frontend

**Using Netlify:**

1. **Update API URL in frontend:**
   Edit `client/src/App.js`:
   ```javascript
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
   
   // Then use it:
   const response = await fetch(`${API_URL}/api/search`, {
   ```

2. **Build the frontend:**
   ```bash
   cd client
   npm install
   npm run build
   ```

3. **Deploy to Netlify:**
   - Go to https://netlify.com
   - Drag and drop the `client/build` folder
   - Or connect GitHub and set:
     - Build command: `cd client && npm install && npm run build`
     - Publish directory: `client/build`
   - Add environment variable: `REACT_APP_API_URL=https://your-backend.onrender.com`

**Using Vercel:**
- Similar to Netlify
- Connect GitHub repo
- Set root directory to `client`
- Add environment variables

## Option 3: Run Locally (For Testing)

### Quick Start:

1. **Install dependencies:**
   ```bash
   npm install
   cd client
   npm install
   cd ..
   ```

2. **Create `.env` file:**
   ```env
   PORT=5000
   GOOGLE_MAPS_API_KEY=your_key_here
   OPENAI_API_KEY=your_key_here
   ```

3. **Run the application:**
   ```bash
   npm run dev
   ```

4. **Access:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Required Changes for Production

### 1. Update Frontend API URL

Edit `client/src/App.js`:

```javascript
// Add at the top
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Update the fetch call
const response = await fetch(`${API_URL}/api/search`, {
```

### 2. Add Production Build Script

Update `package.json`:

```json
{
  "scripts": {
    "start": "NODE_ENV=production node server/index.js",
    "build": "cd client && npm install && npm run build",
    "heroku-postbuild": "npm install && cd client && npm install && npm run build"
  }
}
```

### 3. Update Server to Serve Static Files (Optional)

If deploying together, update `server/index.js`:

```javascript
const path = require('path');

// Add before routes
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}
```

## Environment Variables to Set

In your hosting platform, add these:

```
PORT=5000
GOOGLE_MAPS_API_KEY=your_key
OPENAI_API_KEY=your_key (optional)
FACEBOOK_ACCESS_TOKEN=your_token (optional)
INSTAGRAM_ACCESS_TOKEN=your_token (optional)
REACT_APP_API_URL=https://your-backend-url.com (for frontend)
```

## Recommended Deployment Strategy

**For Beginners:**
- Use **Render** (easiest, free tier)
- Deploy everything together
- One-click deployment from GitHub

**For Production:**
- Frontend: **Vercel** or **Netlify** (fast CDN)
- Backend: **Railway** or **Render** (reliable Node.js hosting)
- Separate deployments = better scalability

## Testing Your Deployment

1. Check backend health: `https://your-backend-url.com/api/health`
2. Test search endpoint with Postman or curl
3. Verify frontend loads and can connect to backend
4. Test a search query

## Troubleshooting

**CORS Errors:**
- Make sure backend URL is correct in frontend
- Check CORS settings in `server/index.js`

**API Not Working:**
- Verify environment variables are set
- Check backend logs
- Ensure API keys are valid

**Build Fails:**
- Check Node.js version (should be 16+)
- Verify all dependencies are in package.json
- Check build logs for specific errors

