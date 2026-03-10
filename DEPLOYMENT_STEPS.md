# 🚀 Complete Deployment Process

Follow these steps in order to deploy EventConnect to Render with MongoDB Atlas.

---

## 📋 Prerequisites Checklist

- [ ] GitHub account
- [ ] MongoDB Atlas account (free)
- [ ] Render account (free)
- [ ] Code pushed to GitHub

---

## Step 1: Set Up MongoDB Atlas Database

### 1.1 Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google account
3. Complete the account setup

### 1.2 Create a Free Cluster
1. Click **"Build a Database"** button
2. Select **FREE (M0) Shared** cluster
3. Choose a cloud provider (AWS recommended)
4. Select a region closest to you (e.g., Mumbai for India)
5. Click **"Create"** (takes 3-5 minutes)

### 1.3 Create Database User
1. Go to **"Database Access"** in left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication method
4. Enter:
   - **Username**: `eventconnect` (or your choice)
   - **Password**: Click "Autogenerate Secure Password" or create your own
   - **⚠️ SAVE THE PASSWORD!** You'll need it for the connection string
5. Under **"Database User Privileges"**, select **"Atlas admin"**
6. Click **"Add User"**

### 1.4 Configure Network Access
1. Go to **"Network Access"** in left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** button (sets 0.0.0.0/0)
   - This allows Render to connect
4. Click **"Confirm"**

### 1.5 Get Connection String
1. Go to **"Database"** in left sidebar
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** and version **"5.5 or later"**
5. Copy the connection string (looks like):
   ```
   mongodb+srv://eventconnect:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. **Replace `<password>`** with your database user password
7. **Add database name** after `.net/` → `.net/eventconnect`
8. Final format:
   ```
   mongodb+srv://eventconnect:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/eventconnect?retryWrites=true&w=majority
   ```
9. **SAVE THIS STRING** - you'll use it in Render

---

## Step 2: Prepare Your Code

### 2.1 Update .env File
1. Open `event-connect/.env` file
2. Replace `YOUR_PASSWORD` with your actual MongoDB password
3. Replace `cluster0.xxxxx.mongodb.net` with your actual cluster URL
4. Save the file

### 2.2 Push to GitHub

**If you haven't initialized git:**
```bash
cd event-connect
git init
git add .
git commit -m "Initial commit - ready for deployment"
```

**Create GitHub repository:**
1. Go to https://github.com/new
2. Repository name: `event-connect`
3. Description: "Event management platform"
4. Choose Public or Private
5. **Don't** initialize with README (you already have one)
6. Click **"Create repository"**

**Push your code:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/event-connect.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 3: Deploy Backend API to Render

### 3.1 Create Render Account
1. Go to https://render.com
2. Click **"Get Started for Free"**
3. Sign up with GitHub (recommended) or email

### 3.2 Create Web Service (Backend)
1. In Render Dashboard, click **"New +"** button (top right)
2. Select **"Web Service"**
3. If not connected, click **"Connect GitHub"** and authorize Render
4. Select your repository: `event-connect`
5. Click **"Connect"**

### 3.3 Configure Backend Service
Fill in the form:

- **Name**: `event-connect-api`
- **Environment**: Select **"Node"**
- **Region**: Choose closest to you (e.g., Mumbai for India)
- **Branch**: `main` (or your default branch)
- **Root Directory**: Leave **empty** (or `event-connect` if repo is in subfolder)
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm run server`

### 3.4 Add Environment Variables
Scroll down to **"Environment Variables"** section and click **"Add Environment Variable"** for each:

1. **MONGODB_URI**
   - Key: `MONGODB_URI`
   - Value: Your MongoDB connection string from Step 1.5
   - Example: `mongodb+srv://eventconnect:password123@cluster0.abc123.mongodb.net/eventconnect?retryWrites=true&w=majority`

2. **NODE_ENV**
   - Key: `NODE_ENV`
   - Value: `production`

3. **PORT**
   - Key: `PORT`
   - Value: `4000`
   - (Render sets this automatically, but you can specify)

4. **CORS_ORIGIN** (temporary, update after frontend deploys)
   - Key: `CORS_ORIGIN`
   - Value: `http://localhost:5173` (we'll update this later)

### 3.5 Deploy Backend
1. Scroll down and click **"Create Web Service"**
2. Render will start building and deploying
3. Wait 2-5 minutes for deployment
4. You'll see build logs in real-time
5. When deployment completes, you'll see:
   - ✅ "Your service is live"
   - **URL**: `https://event-connect-api.onrender.com`
   - **Copy this URL!** You'll need it for frontend

### 3.6 Test Backend
1. Visit: `https://event-connect-api.onrender.com/api/health`
2. Should see: `{"ok":true}`
3. If you see this, backend is working! ✅

---

## Step 4: Deploy Frontend to Render

### 4.1 Create Static Site
1. In Render Dashboard, click **"New +"** button
2. Select **"Static Site"**
3. Connect your GitHub repository: `event-connect`
4. Click **"Connect"**

### 4.2 Configure Frontend Service
Fill in the form:

- **Name**: `event-connect-frontend`
- **Branch**: `main`
- **Root Directory**: Leave **empty** (or `event-connect` if repo is in subfolder)
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`

### 4.3 Add Environment Variables
Click **"Add Environment Variable"**:

- **VITE_API_BASE**
  - Key: `VITE_API_BASE`
  - Value: `https://event-connect-api.onrender.com/api`
  - ⚠️ Replace `event-connect-api` with your actual backend service name from Step 3.5

### 4.4 Deploy Frontend
1. Click **"Create Static Site"**
2. Wait 2-5 minutes for build and deployment
3. When complete, you'll see:
   - ✅ "Your site is live"
   - **URL**: `https://event-connect-frontend.onrender.com`
   - **Copy this URL!**

### 4.5 Test Frontend
1. Visit your frontend URL
2. Should see EventConnect app loading
3. Check browser console (F12) for any errors

---

## Step 5: Update CORS Settings

### 5.1 Update Backend CORS
1. Go back to Render Dashboard
2. Click on your backend service: `event-connect-api`
3. Go to **"Environment"** tab
4. Find `CORS_ORIGIN` variable
5. Click **"Edit"**
6. Update value to your frontend URL:
   ```
   https://event-connect-frontend.onrender.com
   ```
   (Replace with your actual frontend URL)
7. Click **"Save Changes"**
8. Render will automatically redeploy (wait 1-2 minutes)

---

## Step 6: Verify Everything Works

### 6.1 Test Full Flow
1. Visit your frontend URL
2. Try these actions:
   - ✅ View events on dashboard
   - ✅ Create a new team
   - ✅ Create a new event
   - ✅ Buy a ticket for an event
3. Check MongoDB Atlas:
   - Go to MongoDB Atlas Dashboard
   - Click **"Database"** → **"Browse Collections"**
   - Should see `events` and `teams` collections with data

### 6.2 Check Logs (if issues)
- **Backend logs**: Render Dashboard → Your backend service → "Logs" tab
- **Frontend logs**: Render Dashboard → Your frontend service → "Logs" tab
- **MongoDB logs**: MongoDB Atlas → "Database" → "Logs" tab

---

## Step 7: Keep Services Awake (Optional)

Free tier services on Render spin down after 15 minutes of inactivity. To keep them awake:

### Option 1: UptimeRobot (Recommended)
1. Sign up at https://uptimerobot.com (free)
2. Add a monitor:
   - Type: HTTP(s)
   - URL: Your backend URL (e.g., `https://event-connect-api.onrender.com/api/health`)
   - Interval: 5 minutes
3. This will ping your service every 5 minutes to keep it awake

### Option 2: Cron Job
Set up a simple cron job to ping your service periodically.

---

## ✅ Deployment Complete!

Your EventConnect app is now live:

- **Frontend**: https://event-connect-frontend.onrender.com
- **Backend API**: https://event-connect-api.onrender.com/api
- **Database**: MongoDB Atlas (cloud-hosted)

---

## 🔧 Troubleshooting

### Backend Issues

**"Cannot connect to MongoDB"**
- ✅ Check MongoDB connection string is correct
- ✅ Verify Network Access allows 0.0.0.0/0
- ✅ Check database user password is correct
- ✅ Ensure database name is in connection string

**"CORS error"**
- ✅ Verify CORS_ORIGIN includes your frontend URL
- ✅ Check for trailing slashes in URLs
- ✅ Ensure frontend URL matches exactly

**"Build failed"**
- ✅ Check Render logs for specific error
- ✅ Verify all dependencies in package.json
- ✅ Ensure Node.js version is compatible

### Frontend Issues

**"Cannot connect to API"**
- ✅ Verify VITE_API_BASE is set correctly
- ✅ Check backend is running (visit /api/health)
- ✅ Check browser console for CORS errors
- ✅ Verify backend CORS_ORIGIN includes frontend URL

**"Build failed"**
- ✅ Check Render logs
- ✅ Verify vite.config.ts exists
- ✅ Ensure all imports are correct

### Database Issues

**"Database is empty"**
- ✅ Backend auto-seeds on first start
- ✅ Call `POST /api/reset` to reseed manually
- ✅ Check MongoDB Atlas to verify connection

---

## 📝 Next Steps

1. **Custom Domain** (optional): Add your own domain in Render settings
2. **Environment Variables**: Update for production vs development
3. **Monitoring**: Set up alerts in Render
4. **Backups**: Enable MongoDB Atlas backups (paid feature)

---

## 🆘 Need Help?

- **Render Docs**: https://render.com/docs
- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com
- **Render Community**: https://community.render.com

---

## 📋 Quick Reference

### Environment Variables Summary

**Backend (Render Web Service):**
```
MONGODB_URI=mongodb+srv://...
NODE_ENV=production
PORT=4000
CORS_ORIGIN=https://your-frontend.onrender.com
```

**Frontend (Render Static Site):**
```
VITE_API_BASE=https://your-backend.onrender.com/api
```

### Important URLs

- **MongoDB Atlas**: https://cloud.mongodb.com
- **Render Dashboard**: https://dashboard.render.com
- **Your Backend**: https://event-connect-api.onrender.com
- **Your Frontend**: https://event-connect-frontend.onrender.com

---

**🎉 Congratulations! Your app is deployed!**







