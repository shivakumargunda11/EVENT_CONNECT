# 🚀 How to Start the Application

## Quick Start (Both Servers)

```bash
cd event-connect
npm run dev:full
```

This starts both frontend and backend together.

---

## Start Separately

### Backend Only
```bash
cd event-connect
npm run server
```
Backend runs on: http://localhost:4000

### Frontend Only
```bash
cd event-connect
npm run dev
```
Frontend runs on: http://localhost:5173

---

## Verify Everything is Working

### 1. Check Backend
Open: http://localhost:4000/api/health
Should see: `{"ok":true}`

### 2. Check Frontend
Open: http://localhost:5173
Should see: EventConnect app

### 3. Check MongoDB
The backend automatically connects to MongoDB Atlas when it starts.
Look for this in the console: `✓ Connected to MongoDB`

---

## Current Status

✅ MongoDB Atlas: Connected and working
✅ Backend Server: Running on port 4000
✅ API Endpoints: Working (10 events in database)
❓ Frontend: Start with `npm run dev`

---

## If You See "Failed to fetch"

1. **Make sure backend is running:**
   - Check http://localhost:4000/api/health
   - Should return `{"ok":true}`

2. **Make sure frontend is running:**
   - Check http://localhost:5173
   - Should show the app

3. **Check browser console (F12):**
   - Look for specific error messages
   - Check Network tab for failed requests

4. **Restart both servers:**
   ```bash
   # Stop all (Ctrl+C)
   # Then restart:
   npm run dev:full
   ```







