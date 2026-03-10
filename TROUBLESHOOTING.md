# 🔧 Troubleshooting "Failed to fetch" Error

## ✅ MongoDB Connection Status: WORKING

Your MongoDB Atlas connection is **successfully connected**! ✅

## Common Causes of "Failed to fetch" Error

### 1. Frontend Not Running
**Solution:** Start the frontend development server
```bash
cd event-connect
npm run dev
```
The frontend should run on http://localhost:5173

### 2. Backend Not Running
**Solution:** Start the backend server
```bash
cd event-connect
npm run server
```
The backend should run on http://localhost:4000

### 3. Both Servers Not Running
**Solution:** Run both together
```bash
cd event-connect
npm run dev:full
```

### 4. CORS Error
**Check:** Open browser console (F12) and look for CORS errors

**Solution:** Make sure your `.env` file has:
```
CORS_ORIGIN=http://localhost:5173
```

### 5. Wrong API URL
**Check:** Verify `VITE_API_BASE` in `.env`:
```
VITE_API_BASE=http://localhost:4000/api
```

**Note:** After changing `.env`, restart the frontend server.

### 6. Port Already in Use
**Check:** If port 4000 is already in use:
```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

## Quick Fix Steps

1. **Stop all running servers** (Ctrl+C in terminals)

2. **Verify .env file exists** in `event-connect` folder:
   ```powershell
   Get-Content event-connect\.env
   ```

3. **Start both servers:**
   ```bash
   cd event-connect
   npm run dev:full
   ```

4. **Check if servers are running:**
   - Backend: http://localhost:4000/api/health
   - Frontend: http://localhost:5173

5. **Open browser console (F12)** and check for errors

## Test MongoDB Connection

Run this test:
```bash
cd event-connect
node test-mongodb.js
```

If this passes ✅, MongoDB is working correctly.

## Test Backend API

```powershell
# Test health endpoint
Invoke-WebRequest -Uri http://localhost:4000/api/health

# Test events endpoint
Invoke-WebRequest -Uri http://localhost:4000/api/events

# Test teams endpoint
Invoke-WebRequest -Uri http://localhost:4000/api/teams
```

## Current Status

✅ MongoDB Atlas: Connected
✅ Backend Server: Running on port 4000
❓ Frontend: Check if running on port 5173

## Next Steps

1. Make sure frontend is running: `npm run dev`
2. Open http://localhost:5173 in browser
3. Check browser console (F12) for specific error messages
4. Verify API calls are going to http://localhost:4000/api







