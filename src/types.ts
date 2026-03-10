export type EventCategory = 'corporate' | 'university' | 'random'
export type LoginMode = 'member' | 'team'

export type Opening = {
  id: string
  role: string
  budget: string
  requirements: string
  mode: 'remote' | 'hybrid' | 'onsite'
}

export type Milestone = {
  label: string
  done: boolean
  eta: string
}

export type Event = {
  id: string
  name: string
  category: EventCategory
  location: string
  dateRange: string
  summary: string
  progress: number
  teamId: string
  attendees: string
  milestones: Milestone[]
  openings: Opening[]
  latestUpdate?: string
  image?: string
  ticketPrice?: number
}

export type Team = {
  id: string
  name: string
  segment: 'Campus' | 'Corporate' | 'Community'
  focus: string
  lead: string
  members: string[]
  availability: string
  recentWins: string[]
  image?: string
}

export type RequestStatus =
  | 'pending'
  | 'team-accepted'
  | 'team-declined'
  | 'member-accepted'
  | 'member-declined'
  | 'confirmed'

export type CollaborationRequest = {
  id: string
  eventId: string
  openingId: string
  requester: LoginMode
  status: RequestStatus
  note: string
  paymentRequired: boolean
  paymentStatus: 'unpaid' | 'paid'
}

