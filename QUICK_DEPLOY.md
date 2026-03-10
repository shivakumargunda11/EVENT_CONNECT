# Quick Deployment Guide

## 🚀 Fast Track to Deploy

### Step 1: MongoDB Atlas (5 minutes)

1. **Sign up**: https://www.mongodb.com/cloud/atlas
2. **Create Free Cluster**: 
   - Click "Build a Database"
   - Choose FREE (M0) tier
   - Select region closest to you
   - Click "Create"

3. **Create Database User**:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `eventconnect`
   - Password: Generate secure password (SAVE IT!)
   - Privileges: "Atlas admin"
   - Click "Add User"

4. **Network Access**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Replace `<dbname>` with `eventconnect`
   - **SAVE THIS STRING!**

Example:
```
mongodb+srv://eventconnect:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/eventconnect?retryWrites=true&w=majority
```

---

### Step 2: Push to GitHub

```bash
cd event-connect
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/event-connect.git
git push -u origin main
```

---

### Step 3: Deploy Backend to Render

1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Web Service"**
3. Connect GitHub and select your repo
4. Configure:
   - **Name**: `event-connect-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run server`
5. **Environment Variables** (click "Advanced"):
   ```
   MONGODB_URI=mongodb+srv://eventconnect:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/eventconnect?retryWrites=true&w=majority
   PORT=4000
   NODE_ENV=production
   CORS_ORIGIN=https://event-connect-frontend.onrender.com
   ```
6. Click **"Create Web Service"**
7. Wait for deployment (2-5 minutes)
8. **Copy your API URL** (e.g., `https://event-connect-api.onrender.com`)

---

### Step 4: Deploy Frontend to Render

1. In Render, click **"New +"** → **"Static Site"**
2. Connect GitHub and select your repo
3. Configure:
   - **Name**: `event-connect-frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. **Environment Variables**:
   ```
   VITE_API_BASE=https://event-connect-api.onrender.com/api
   ```
   (Use your actual backend URL from Step 3)
5. Click **"Create Static Site"**
6. Wait for deployment
7. **Copy your frontend URL** (e.g., `https://event-connect-frontend.onrender.com`)

---

### Step 5: Update CORS

1. Go back to your backend service in Render
2. Go to **Environment** tab
3. Update `CORS_ORIGIN`:
   ```
   CORS_ORIGIN=https://event-connect-frontend.onrender.com
   ```
   (Use your actual frontend URL)
4. Click **"Save Changes"**
5. Wait for redeploy

---

### Step 6: Test

1. Visit your frontend URL
2. Should see EventConnect app
3. Try creating an event or team
4. Check MongoDB Atlas → Database → Browse Collections to see data

---

## ✅ Done!

Your app is now live!

- **Frontend**: https://event-connect-frontend.onrender.com
- **Backend API**: https://event-connect-api.onrender.com/api

---

## 🔧 Troubleshooting

**Backend won't start?**
- Check MongoDB connection string
- Verify Network Access allows 0.0.0.0/0
- Check Render logs

**Frontend can't connect to API?**
- Verify `VITE_API_BASE` is correct
- Check CORS_ORIGIN includes frontend URL
- Check browser console for errors

**Database empty?**
- Backend auto-seeds on first start
- Or call: `POST https://your-api.onrender.com/api/reset`

---

## 📝 Notes

- Free tier services spin down after 15 min inactivity
- First request after spin-down takes ~30 seconds
- Use UptimeRobot to keep services awake (optional)







