import type { Event, Team } from '../types'
import { Pill, ProgressBar } from './ui'

export function TeamDetail({
  team,
  events,
  onOpenEventDetail,
  onBack,
  onEdit,
}: {
  team: Team
  events: Event[]
  onOpenEventDetail: (id: string) => void
  onBack: () => void
  onEdit?: (team: Team) => void
}) {
  return (
    <div className="column">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Team profile</p>
          <h2>{team.name}</h2>
          <p className="lead">{team.focus}</p>
        </div>
        <div className="pill-row">
          <Pill label={team.segment} tone="accent" />
          <Pill label={team.availability} />
          {onEdit && (
            <button className="primary" onClick={() => onEdit(team)} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              Edit Team
            </button>
          )}
          <button className="ghost" onClick={onBack}>
            Back to dashboard
          </button>
        </div>
      </div>
      <div className="detail-card">
        {team.image && (
          <img src={team.image} alt={team.name} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
        )}
        <div className="muted">Lead: {team.lead}</div>
        <div className="muted">Members: {team.members.join(', ')}</div>
        <div className="pill-row wrap" style={{ marginTop: 10 }}>
          {team.recentWins.map((win) => (
            <Pill key={win} label={win} />
          ))}
        </div>
      </div>

      <div className="panel-header space-top">
        <div>
          <p className="eyebrow">Events handled</p>
          <h3>Jump into any event this team owns</h3>
        </div>
      </div>
      <div className="card-grid">
        {events.map((evt) => (
          <button key={evt.id} className="event-card" onClick={() => onOpenEventDetail(evt.id)}>
            {evt.image && (
              <img src={evt.image} alt={evt.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px 8px 0 0', marginBottom: '0.5rem' }} />
            )}
            <div className="card-top">
              <div className="event-name">{evt.name}</div>
              <Pill label={evt.dateRange} tone="neutral" />
            </div>
            <div className="muted">{evt.location}</div>
            <p>{evt.summary}</p>
            <div className="progress-row">
              <ProgressBar value={evt.progress} />
              <span className="muted">{evt.progress}%</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

