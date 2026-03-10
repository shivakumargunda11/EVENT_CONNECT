# 🔧 Setting Up Environment Variables

## Step 1: Create .env File

1. In the `event-connect` folder, create a new file named `.env`
2. Copy the contents from `env.template` file
3. Fill in your actual values (see below)

## Step 2: Fill in MongoDB Atlas Connection

Replace this line:
```
MONGODB_URI=mongodb+srv://eventconnect:YOUR_PASSWORD_HERE@cluster0.xxxxx.mongodb.net/eventconnect?retryWrites=true&w=majority
```

With your actual connection string from MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://eventconnect:actualpassword123@cluster0.abc123.mongodb.net/eventconnect?retryWrites=true&w=majority
```

**How to get it:**
1. Go to MongoDB Atlas Dashboard
2. Click "Database" → "Connect"
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Add `/eventconnect` before the `?` (database name)

## Step 3: Update CORS_ORIGIN (for production)

For local development, keep:
```
CORS_ORIGIN=http://localhost:5173
```

After deploying to Render, add your frontend URL:
```
CORS_ORIGIN=http://localhost:5173,https://event-connect-frontend.onrender.com
```

## Step 4: Update VITE_API_BASE (for production)

For local development, keep:
```
VITE_API_BASE=http://localhost:4000/api
```

After deploying to Render, update to:
```
VITE_API_BASE=https://event-connect-api.onrender.com/api
```

## Example .env File (Local Development)

```env
MONGODB_URI=mongodb+srv://eventconnect:mypassword123@cluster0.abc123.mongodb.net/eventconnect?retryWrites=true&w=majority
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
VITE_API_BASE=http://localhost:4000/api
```

## Example .env File (Production - for reference only)

```env
MONGODB_URI=mongodb+srv://eventconnect:productionpassword@cluster0.abc123.mongodb.net/eventconnect?retryWrites=true&w=majority
PORT=4000
NODE_ENV=production
CORS_ORIGIN=https://event-connect-frontend.onrender.com
VITE_API_BASE=https://event-connect-api.onrender.com/api
```

**Note:** For production, you'll set these in Render Dashboard, not in .env file.







