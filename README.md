# EventConnect

A modern event management platform connecting events, teams, and opportunities.

## Features

- 🎯 Event Management - Create and manage events with detailed information
- 👥 Team Collaboration - Assign teams to events and track progress
- 💰 Ticket Sales - Buy tickets for events with integrated payment
- 📊 Dashboard - Track events, teams, and milestones
- 🎫 Event Tickets - Digital ticket generation and management

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB (MongoDB Atlas)
- **Deployment**: Render

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd event-connect
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/eventconnect
PORT=4000
CORS_ORIGIN=http://localhost:5173
```

4. Start the development server:
```bash
npm run dev:full
```

This will start both the frontend (port 5173) and backend (port 4000).

### Development

- Frontend only: `npm run dev`
- Backend only: `npm run server`
- Both: `npm run dev:full`

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to Render and MongoDB Atlas.

## Project Structure

```
event-connect/
├── server/          # Backend API
│   ├── index.js    # Express server
│   └── seeds.js    # Database seed data
├── src/            # Frontend React app
│   ├── components/ # React components
│   ├── App.tsx     # Main app component
│   └── types.ts    # TypeScript types
├── dist/           # Production build (generated)
└── package.json    # Dependencies and scripts
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/events` - Get all events
- `POST /api/events` - Create event
- `GET /api/events/:id` - Get event by ID
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create team
- `GET /api/teams/:id` - Get team by ID
- `POST /api/reset` - Reset and seed database

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 4000)
- `CORS_ORIGIN` - Allowed CORS origins
- `NODE_ENV` - Environment (development/production)
- `VITE_API_BASE` - API base URL for frontend

## License

MIT







