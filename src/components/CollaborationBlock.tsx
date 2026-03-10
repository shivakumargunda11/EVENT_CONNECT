import { statusCopy } from '../data'
import type {
  CollaborationRequest,
  Event,
  LoginMode,
  Opening,
  RequestStatus,
} from '../types'
import { Pill } from './ui'

export function CollaborationBlock({
  event,
  request,
  onSendRequest,
  onTeamDecision,
  onMemberDecision,
  onPay,
  loginMode,
}: {
  event: Event
  request?: CollaborationRequest
  onSendRequest: (opening: Opening) => void
  onTeamDecision: (status: Extract<RequestStatus, 'team-accepted' | 'team-declined'>) => void
  onMemberDecision: (accept: boolean) => void
  onPay: () => void
  loginMode: LoginMode
}) {
  return (
    <div className="collab">
      <div className="card-top">
        <div>
          <div className="eyebrow">Collaborate</div>
          <div className="event-name small">Open roles for this event</div>
        </div>
        <Pill label={loginMode === 'team' ? 'Team actions' : 'Member actions'} tone="accent" />
      </div>

      <div className="openings">
        {event.openings.map((opening) => (
          <div key={opening.id} className="opening" onClick={() => onSendRequest(opening)}>
            <div className="card-top">
              <div>
                <div className="event-name tiny">{opening.role}</div>
                <div className="muted">{opening.requirements}</div>
              </div>
              <div className="pill-col">
                <Pill label={opening.budget} />
                <Pill label={opening.mode} tone="success" />
              </div>
            </div>
            <div className="action-row">
              <button
                className="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  onSendRequest(opening)
                }}
              >
                Send request to team
              </button>
            </div>
          </div>
        ))}
      </div>

      {request ? (
        <div className="flow">
          <div className="flow-row">
            <Pill label="Request sent" tone="accent" />
            <span>{request.note}</span>
          </div>
          <div className="flow-row">
            <span className="muted">Team decision</span>
            <div className="pill-row">
              <button className="ghost" onClick={() => onTeamDecision('team-accepted')}>
                Team accepts
              </button>
              <button className="ghost" onClick={() => onTeamDecision('team-declined')}>
                Team declines
              </button>
            </div>
          </div>
          <div className="flow-row">
            <span className="muted">Member response</span>
            <div className="pill-row">
              <button className="ghost" onClick={() => onMemberDecision(true)}>
                Accept offer
              </button>
              <button className="ghost" onClick={() => onMemberDecision(false)}>
                Decline offer
              </button>
            </div>
          </div>
          {request.status === 'member-accepted' && request.paymentRequired && (
            <div className="flow-row">
              <span>Payment pending</span>
              <button className="primary ghost" onClick={onPay}>
                Pay & confirm
              </button>
            </div>
          )}
          <div className="flow-row">
            <Pill
              label={
                request.paymentStatus === 'paid' ? 'Payment completed' : statusCopy[request.status]
              }
              tone={request.status === 'confirmed' ? 'success' : 'neutral'}
            />
            <span className="muted">
              {request.status === 'confirmed'
                ? 'Team notified — you are now on this event.'
                : statusCopy[request.status]}
            </span>
          </div>
        </div>
      ) : (
        <div className="muted">Pick an opening to start the collaborate flow.</div>
      )}
    </div>
  )
}

