# Deployment Guide: EventConnect on Render + MongoDB Atlas

This guide will help you deploy EventConnect to Render and set up MongoDB Atlas.

## Prerequisites

1. GitHub account (to host your code)
2. MongoDB Atlas account (free tier available)
3. Render account (free tier available)

---

## Step 1: Set Up MongoDB Atlas

### 1.1 Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new organization (or use default)

### 1.2 Create a Cluster
1. Click **"Build a Database"**
2. Choose **FREE (M0) Shared** cluster
3. Select a cloud provider and region (choose closest to your users)
4. Click **"Create"** (takes 3-5 minutes)

### 1.3 Configure Database Access
1. Go to **Database Access** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter username and generate a secure password (SAVE THIS!)
5. Set privileges to **"Atlas admin"** or **"Read and write to any database"**
5. Click **"Add User"**

### 1.4 Configure Network Access
1. Go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. For development: Click **"Add Current IP Address"**
4. For production: Click **"Allow Access from Anywhere"** (0.0.0.0/0)
5. Click **"Confirm"**

### 1.5 Get Connection String
1. Go to **Database** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
5. Replace `<password>` with your database user password
6. Replace `<dbname>` with `eventconnect` (or your preferred database name)
7. **SAVE THIS CONNECTION STRING** - you'll need it for Render

Example connection string:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/eventconnect?retryWrites=true&w=majority
```

---

## Step 2: Prepare Your Code for Deployment

### 2.1 Push Code to GitHub
1. Initialize git (if not already):
   ```bash
   cd event-connect
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub
3. Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/event-connect.git
   git branch -M main
   git push -u origin main
   ```

### 2.2 Update Environment Variables
The `.env.example` file shows what environment variables you need. You'll set these in Render.

---

## Step 3: Deploy Backend API to Render

### 3.1 Create Web Service
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account if not already connected
4. Select your repository: `event-connect`
5. Configure the service:
   - **Name**: `event-connect-api`
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: Leave empty (or `event-connect` if repo is in subfolder)
   - **Build Command**: `npm install`
   - **Start Command**: `npm run server`

### 3.2 Set Environment Variables
In the Render dashboard, go to **Environment** tab and add:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/eventconnect?retryWrites=true&w=majority
PORT=4000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-url.onrender.com
```

**Important**: Replace with your actual MongoDB connection string and frontend URL.

### 3.3 Deploy
1. Click **"Create Web Service"**
2. Render will start building and deploying
3. Wait for deployment to complete (usually 2-5 minutes)
4. Note your API URL (e.g., `https://event-connect-api.onrender.com`)

---

## Step 4: Deploy Frontend to Render

### 4.1 Create Static Site
1. In Render Dashboard, click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `event-connect-frontend`
   - **Branch**: `main`
   - **Root Directory**: Leave empty (or `event-connect` if repo is in subfolder)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

### 4.2 Set Environment Variables
Add:
```
VITE_API_BASE=https://event-connect-api.onrender.com/api
```

Replace with your actual backend API URL.

### 4.3 Deploy
1. Click **"Create Static Site"**
2. Wait for deployment
3. Note your frontend URL (e.g., `https://event-connect-frontend.onrender.com`)

### 4.4 Update Backend CORS
1. Go back to your backend service
2. Update `CORS_ORIGIN` environment variable with your frontend URL:
   ```
   CORS_ORIGIN=https://event-connect-frontend.onrender.com
   ```
3. Click **"Save Changes"** - this will trigger a redeploy

---

## Step 5: Alternative - Single Service Deployment

If you prefer to deploy everything as one service, you can modify the server to serve the frontend:

### 5.1 Update Server to Serve Frontend
The server can be updated to serve static files from the `dist` folder after building.

### 5.2 Update Build Command
In Render, set:
- **Build Command**: `npm install && npm run build && npm install --production`
- **Start Command**: `npm run server`

---

## Step 6: Verify Deployment

1. **Test Backend API**:
   - Visit: `https://your-api.onrender.com/api/health`
   - Should return: `{"ok":true}`

2. **Test Frontend**:
   - Visit your frontend URL
   - Should load the EventConnect app

3. **Test Database Connection**:
   - Try creating an event or team
   - Check MongoDB Atlas dashboard to see if data appears

---

## Troubleshooting

### Backend Issues

**Connection Error**:
- Check MongoDB Atlas Network Access (must allow Render IPs)
- Verify connection string is correct
- Check database user credentials

**CORS Errors**:
- Ensure `CORS_ORIGIN` includes your frontend URL
- Check for trailing slashes in URLs

**Build Failures**:
- Check build logs in Render dashboard
- Ensure all dependencies are in `package.json`

### Frontend Issues

**API Not Connecting**:
- Verify `VITE_API_BASE` is set correctly
- Check browser console for errors
- Ensure backend is running

**Build Failures**:
- Check that `vite.config.ts` exists (create if missing)
- Verify all imports are correct

---

## Environment Variables Summary

### Backend (API Service)
```
MONGODB_URI=mongodb+srv://...
PORT=4000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend.onrender.com
```

### Frontend (Static Site)
```
VITE_API_BASE=https://your-api.onrender.com/api
```

---

## MongoDB Atlas Security Best Practices

1. **Use Strong Passwords**: Generate secure passwords for database users
2. **Limit Network Access**: Only allow IPs that need access
3. **Use Database Users**: Don't use your Atlas admin account for applications
4. **Enable Encryption**: MongoDB Atlas encrypts by default
5. **Regular Backups**: Enable automated backups (available in paid tiers)

---

## Render Free Tier Limitations

- **Spins Down**: Free services spin down after 15 minutes of inactivity
- **Cold Start**: First request after spin-down takes ~30 seconds
- **Build Time**: Limited build minutes per month
- **Bandwidth**: Limited bandwidth per month

**Tip**: Use a service like [UptimeRobot](https://uptimerobot.com) to ping your service every 5 minutes to keep it awake.

---

## Next Steps

1. Set up custom domains (optional)
2. Enable HTTPS (automatic on Render)
3. Set up monitoring and alerts
4. Configure automated backups for MongoDB

---

## Support

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Render Community](https://community.render.com)







