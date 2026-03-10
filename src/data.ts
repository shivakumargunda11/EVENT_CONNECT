import type { EventCategory, RequestStatus } from './types'

export const categoryLabels: Record<EventCategory, string> = {
  corporate: 'Corporate Events',
  university: 'University + Campus',
  random: 'Community & Pop-ups',
}

export const statusCopy: Record<RequestStatus, string> = {
  pending: 'Waiting for team to review your request',
  'team-accepted': 'Team accepted and shared the offer details',
  'team-declined': 'Team declined this opening',
  'member-accepted': 'You accepted — payment required to lock in',
  'member-declined': 'You declined the team offer',
  confirmed: 'You joined the team for this event',
}

