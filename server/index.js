import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import { eventsSeed, teamsSeed } from './seeds.js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? ['http://localhost:5173'],
    credentials: false, // No authentication required
  }),
)

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eventconnect'
const PORT = process.env.PORT || 4000

function normalizeCurrency(value = '') {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed) return ''
  const replaced = trimmed.replace(/\$/g, '₹')
  if (/^₹/.test(replaced)) return replaced
  if (/^[0-9]/.test(replaced)) return `₹${replaced}`
  return replaced
}

const OpeningSchema = new mongoose.Schema(
  {
    id: String,
    role: String,
    budget: String,
    requirements: String,
    mode: String,
  },
  { _id: false },
)

const MilestoneSchema = new mongoose.Schema(
  {
    label: String,
    done: Boolean,
    eta: String,
  },
  { _id: false },
)

const EventSchema = new mongoose.Schema(
  {
    id: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    category: { type: String, enum: ['corporate', 'university', 'random'], required: true },
    location: { type: String, required: true },
    dateRange: { type: String, required: true },
    summary: { type: String, required: true },
    progress: { type: Number, default: 0 },
    teamId: { type: String, required: true },
    attendees: { type: String, default: '' },
    latestUpdate: { type: String, default: '' },
    image: { type: String, default: '' },
    ticketPrice: { type: Number, default: 500 },
    milestones: { type: [MilestoneSchema], default: [] },
    openings: { type: [OpeningSchema], default: [] },
  },
  { timestamps: true },
)

const TeamSchema = new mongoose.Schema({
  id: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  segment: { type: String, enum: ['Campus', 'Corporate', 'Community'], required: true },
  focus: { type: String, default: '' },
  lead: { type: String, default: '' },
  members: { type: [String], default: [] },
  availability: { type: String, default: '' },
  recentWins: { type: [String], default: [] },
  image: { type: String, default: '' },
})

const EventModel = mongoose.model('Event', EventSchema)
const TeamModel = mongoose.model('Team', TeamSchema)

async function resetAndSeed() {
  await EventModel.deleteMany({})
  await TeamModel.deleteMany({})
  console.log('Seeding teams...')
  await TeamModel.insertMany(teamsSeed)
  console.log(`Seeded ${teamsSeed.length} teams`)
  console.log('Seeding events...')
  await EventModel.insertMany(eventsSeed)
  console.log(`Seeded ${eventsSeed.length} events`)
  console.log('Database reset and seeded with initial data')
}

async function ensureSeeded() {
  try {
    const eventCount = await EventModel.countDocuments()
    const teamCount = await TeamModel.countDocuments()
    
    if (teamCount === 0) {
      console.log('Seeding teams...')
      try {
        await TeamModel.insertMany(teamsSeed)
        console.log(`✓ Seeded ${teamsSeed.length} teams`)
      } catch (err) {
        console.error('Error seeding teams:', err)
        throw err
      }
    } else {
      console.log(`Database has ${teamCount} teams`)
    }
    
    if (eventCount === 0) {
      console.log('Seeding events...')
      try {
        await EventModel.insertMany(eventsSeed)
        console.log(`✓ Seeded ${eventsSeed.length} events`)
      } catch (err) {
        console.error('Error seeding events:', err)
        throw err
      }
    } else {
      console.log(`Database has ${eventCount} events`)
    }
  } catch (err) {
    console.error('Error in ensureSeeded:', err)
    throw err
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/events', async (_req, res) => {
  const events = await EventModel.find({}).lean()
  res.json(events)
})

app.get('/api/events/:id', async (req, res) => {
  const event = await EventModel.findOne({ id: req.params.id }).lean()
  if (!event) return res.status(404).json({ error: 'Not found' })
  res.json(event)
})

app.post('/api/events', async (req, res) => {
  try {
    // No authentication required - this endpoint is public
    console.log('POST /api/events - Request received (no auth required)')
    const payload = req.body
    if (!payload?.name || !payload?.category || !payload?.teamId || !payload?.location || !payload?.dateRange || !payload?.summary) {
      return res
        .status(400)
        .json({ error: 'name, category, teamId, location, dateRange, and summary are required' })
    }

    const id =
      payload.id ||
      payload.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .slice(0, 48) ||
      `evt-${Date.now()}`

    const openings = (payload.openings || []).map((opening, idx) => ({
      id: opening.id || `opening-${id}-${idx}`,
      role: opening.role || '',
      budget: normalizeCurrency(opening.budget || ''),
      requirements: opening.requirements || '',
      mode: opening.mode || 'onsite',
    }))

    const milestones = (payload.milestones || []).map((m) => ({
      label: m.label || '',
      done: Boolean(m.done),
      eta: m.eta || '',
    }))

    const eventDoc = {
      id,
      name: payload.name,
      category: payload.category,
      location: payload.location,
      dateRange: payload.dateRange,
      summary: payload.summary,
      progress: Number(payload.progress ?? 0) || 0,
      teamId: payload.teamId,
      attendees: payload.attendees || '',
      latestUpdate: payload.latestUpdate || '',
      image: payload.image || '',
      ticketPrice: Number(payload.ticketPrice ?? 500) || 500,
      milestones,
      openings,
    }

    const exists = await EventModel.findOne({ id })
    if (exists) {
      return res.status(409).json({ error: 'Event id already exists' })
    }

    const created = await EventModel.create(eventDoc)
    res.status(201).json(created.toObject())
  } catch (err) {
    console.error('Error creating event:', err)
    const message = err instanceof Error ? err.message : 'Failed to create event'
    res.status(500).json({ error: message })
  }
})

app.put('/api/events/:id', async (req, res) => {
  try {
    console.log(`PUT /api/events/${req.params.id} - Update request received`)
    const payload = req.body
    const eventId = req.params.id

    const existingEvent = await EventModel.findOne({ id: eventId })
    if (!existingEvent) {
      return res.status(404).json({ error: 'Event not found' })
    }

    if (!payload?.name || !payload?.category || !payload?.teamId || !payload?.location || !payload?.dateRange || !payload?.summary) {
      return res
        .status(400)
        .json({ error: 'name, category, teamId, location, dateRange, and summary are required' })
    }

    const openings = (payload.openings || []).map((opening, idx) => ({
      id: opening.id || `opening-${eventId}-${idx}`,
      role: opening.role || '',
      budget: normalizeCurrency(opening.budget || ''),
      requirements: opening.requirements || '',
      mode: opening.mode || 'onsite',
    }))

    const milestones = (payload.milestones || []).map((m) => ({
      label: m.label || '',
      done: Boolean(m.done),
      eta: m.eta || '',
    }))

    const updateDoc = {
      name: payload.name,
      category: payload.category,
      location: payload.location,
      dateRange: payload.dateRange,
      summary: payload.summary,
      progress: Number(payload.progress ?? existingEvent.progress) || 0,
      teamId: payload.teamId,
      attendees: payload.attendees || '',
      latestUpdate: payload.latestUpdate || existingEvent.latestUpdate || '',
      image: payload.image || '',
      ticketPrice: Number(payload.ticketPrice ?? existingEvent.ticketPrice ?? 500) || 500,
      milestones,
      openings,
    }

    const updated = await EventModel.findOneAndUpdate(
      { id: eventId },
      updateDoc,
      { new: true, runValidators: true }
    )

    if (!updated) {
      return res.status(404).json({ error: 'Event not found' })
    }

    res.json(updated.toObject())
  } catch (err) {
    console.error('Error updating event:', err)
    const message = err instanceof Error ? err.message : 'Failed to update event'
    res.status(500).json({ error: message })
  }
})

app.get('/api/teams', async (_req, res) => {
  const teams = await TeamModel.find({}).lean()
  res.json(teams)
})

app.get('/api/teams/:id', async (req, res) => {
  const team = await TeamModel.findOne({ id: req.params.id }).lean()
  if (!team) return res.status(404).json({ error: 'Not found' })
  const events = await EventModel.find({ teamId: team.id }).lean()
  res.json({ team, events })
})

app.post('/api/teams', async (req, res) => {
  try {
    const payload = req.body
    if (!payload?.name || !payload?.segment) {
      return res.status(400).json({ error: 'name and segment are required' })
    }

    const id =
      payload.id ||
      payload.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .slice(0, 48) ||
      `team-${Date.now()}`

    const exists = await TeamModel.findOne({ id })
    if (exists) {
      return res.status(409).json({ error: 'Team id already exists' })
    }

    const teamDoc = {
      id,
      name: payload.name,
      segment: payload.segment,
      focus: payload.focus || '',
      lead: payload.lead || '',
      members: payload.members || [],
      availability: payload.availability || '',
      recentWins: payload.recentWins || [],
      image: payload.image || '',
    }

    const created = await TeamModel.create(teamDoc)
    res.status(201).json(created.toObject())
  } catch (err) {
    console.error('Error creating team:', err)
    const message = err instanceof Error ? err.message : 'Failed to create team'
    res.status(500).json({ error: message })
  }
})

app.put('/api/teams/:id', async (req, res) => {
  try {
    console.log(`PUT /api/teams/${req.params.id} - Update request received`)
    const payload = req.body
    const teamId = req.params.id

    const existingTeam = await TeamModel.findOne({ id: teamId })
    if (!existingTeam) {
      return res.status(404).json({ error: 'Team not found' })
    }

    if (!payload?.name || !payload?.segment) {
      return res.status(400).json({ error: 'name and segment are required' })
    }

    const updateDoc = {
      name: payload.name,
      segment: payload.segment,
      focus: payload.focus || '',
      lead: payload.lead || '',
      members: payload.members || [],
      availability: payload.availability || '',
      recentWins: payload.recentWins || [],
      image: payload.image || '',
    }

    const updated = await TeamModel.findOneAndUpdate(
      { id: teamId },
      updateDoc,
      { new: true, runValidators: true }
    )

    if (!updated) {
      return res.status(404).json({ error: 'Team not found' })
    }

    res.json(updated.toObject())
  } catch (err) {
    console.error('Error updating team:', err)
    const message = err instanceof Error ? err.message : 'Failed to update team'
    res.status(500).json({ error: message })
  }
})

app.post('/api/reset', async (_req, res) => {
  try {
    await resetAndSeed()
    const eventCount = await EventModel.countDocuments()
    const teamCount = await TeamModel.countDocuments()
    res.json({ 
      message: 'Database reset and reinitialized successfully',
      teams: teamCount,
      events: eventCount
    })
  } catch (err) {
    console.error('Error resetting database:', err)
    const message = err instanceof Error ? err.message : 'Failed to reset database'
    res.status(500).json({ error: message, details: err })
  }
})

async function start() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('✓ Connected to MongoDB')
    await ensureSeeded()
    app.listen(PORT, () => {
      console.log(`✓ API running on port ${PORT}`)
      console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

start().catch((err) => {
  console.error('Failed to start server', err)
  process.exit(1)
})

