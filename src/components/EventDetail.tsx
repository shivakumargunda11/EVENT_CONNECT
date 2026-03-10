import { categoryLabels } from '../data'
import type {
  CollaborationRequest,
  Event,
  LoginMode,
  Opening,
  RequestStatus,
  Team,
} from '../types'
import { CollaborationBlock } from './CollaborationBlock'
import { Pill, ProgressBar } from './ui'

export function EventDetail({
  event,
  team,
  request,
  loginMode,
  onSendRequest,
  onTeamDecision,
  onMemberDecision,
  onPay,
  onBack,
  onOpenTeamDetail,
  onBuyTicket,
  onEdit,
}: {
  event: Event
  team: Team
  request?: CollaborationRequest
  loginMode: LoginMode
  onSendRequest: (opening: Opening) => void
  onTeamDecision: (status: Extract<RequestStatus, 'team-accepted' | 'team-declined'>) => void
  onMemberDecision: (accept: boolean) => void
  onPay: () => void
  onBack: () => void
  onOpenTeamDetail: (id: string) => void
  onBuyTicket?: (event: Event) => void
  onEdit?: (event: Event) => void
}) {
  return (
    <div className="column">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Event detail</p>
          <h2>{event.name}</h2>
          <p className="lead">
            {event.location} • {event.dateRange}
          </p>
        </div>
        <div className="pill-row">
          <Pill label={categoryLabels[event.category]} />
          <Pill label={event.attendees} tone="accent" />
          {event.ticketPrice && (
            <Pill label={`₹${event.ticketPrice}`} tone="success" />
          )}
          {onEdit && (
            <button className="primary" onClick={() => onEdit(event)} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              Edit Event
            </button>
          )}
          {onBuyTicket && (
            <button className="primary" onClick={() => onBuyTicket(event)}>
              Buy Ticket - ₹{event.ticketPrice || 500}
            </button>
          )}
          <button className="ghost" onClick={onBack}>
            Back to dashboard
          </button>
        </div>
      </div>

      <div className="detail-card">
        {event.image && (
          <img src={event.image} alt={event.name} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
        )}
        <div className="progress-row">
          <ProgressBar value={event.progress} />
          <span className="muted">{event.progress}% complete</span>
        </div>
        <p>{event.summary}</p>
        <div className="milestones">
          {event.milestones.map((item) => (
            <div key={item.label} className="milestone">
              <input type="checkbox" checked={item.done} readOnly />
              <div>
                <div>{item.label}</div>
                <div className="muted">{item.eta}</div>
              </div>
            </div>
          ))}
        </div>
        <button className="team-tile clickable" onClick={() => onOpenTeamDetail(team.id)}>
          <div>
            <div className="eyebrow">Team on it</div>
            <div className="event-name small">{team.name}</div>
            <div className="muted">Lead: {team.lead}</div>
            <div className="muted">Members: {team.members.join(', ')}</div>
          </div>
          <Pill label={team.segment} tone="success" />
        </button>
        <CollaborationBlock
          event={event}
          request={request}
          onSendRequest={onSendRequest}
          onTeamDecision={onTeamDecision}
          onMemberDecision={onMemberDecision}
          onPay={onPay}
          loginMode={loginMode}
        />
      </div>
    </div>
  )
}

