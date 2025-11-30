# 🚀 Quick Start Guide

## Option 1: Run Locally (Easiest for Testing)

### Step 1: Install Everything
```bash
npm run install-all
```

### Step 2: Create `.env` file
Create a file named `.env` in the root folder:
```env
PORT=5000
GOOGLE_MAPS_API_KEY=your_key_here
```

### Step 3: Run
```bash
npm run dev
```

### Step 4: Open Browser
Go to: **http://localhost:3000**

---

## Option 2: Deploy to Render (Recommended - Free)

### Why Render?
- ✅ Free tier available
- ✅ Easy deployment
- ✅ Handles both frontend and backend
- ✅ Auto-deploys from GitHub

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to Render.com**
   - Sign up at https://render.com (free)
   - Click "New +" → "Web Service"
   - Connect your GitHub account
   - Select your repository

3. **Configure:**
   - **Name**: customer-discovery-platform
   - **Environment**: Node
   - **Build Command**: `npm install && cd client && npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**: 
     - `NODE_ENV` = `production`
     - `PORT` = `5000` (auto-set by Render)
     - `GOOGLE_MAPS_API_KEY` = your key
     - `OPENAI_API_KEY` = your key (optional)

4. **Deploy!**
   - Click "Create Web Service"
   - Wait 5-10 minutes for first build
   - Your app will be live at: `https://your-app-name.onrender.com`

---

## Option 3: Separate Deployments

### Frontend → Netlify (Free)
### Backend → Railway (Free Trial)

#### Deploy Backend First:

1. **Go to Railway.app**
   - Sign up at https://railway.app
   - Click "New Project" → "Deploy from GitHub"
   - Select your repo
   - Set root directory to: `server` (or keep root)
   - Add environment variables
   - Note your backend URL: `https://your-backend.railway.app`

#### Deploy Frontend:

1. **Update API URL**
   - In Netlify, add environment variable:
     - `REACT_APP_API_URL` = `https://your-backend.railway.app`

2. **Deploy to Netlify**
   - Go to https://netlify.com
   - Drag & drop `client/build` folder
   - OR connect GitHub and set:
     - Build command: `cd client && npm install && npm run build`
     - Publish directory: `client/build`
   - Add environment variable: `REACT_APP_API_URL`

---

## Getting API Keys

### Google Maps API (Required for Real Searches)

1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable "Places API"
4. Go to "Credentials" → "Create Credentials" → "API Key"
5. Copy the key
6. (Optional) Restrict the key to Places API only

**Free Tier**: $200 credit/month (usually enough for testing)

### OpenAI API (Optional - for Better AI Analysis)

1. Go to https://platform.openai.com/
2. Sign up / Login
3. Go to "API Keys"
4. Create new key
5. Copy it

**Cost**: Pay-as-you-go (very cheap for this use case)

---

## Testing Without API Keys

The platform works without API keys using **mock data** for demonstration. Perfect for testing the UI!

Just run:
```bash
npm run dev
```

And try a search - you'll see sample results.

---

## Common Issues

### "Cannot connect to API"
- Make sure backend is running
- Check if port 5000 is available
- Verify API URL in frontend

### "CORS Error"
- Backend CORS is already configured
- If deploying separately, make sure backend URL is correct

### "Build Failed"
- Check Node.js version (need 16+)
- Run `npm install` in both root and client folders
- Check error logs

---

## Need Help?

1. Check `DEPLOYMENT.md` for detailed instructions
2. Check `README.md` for full documentation
3. Check server logs for errors

---

## Summary

**For Quick Testing**: Run locally with `npm run dev`

**For Production**: Deploy to Render (easiest) or Railway + Netlify (more control)

**Without API Keys**: Still works with mock data!

