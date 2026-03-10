import { useMemo, useState } from 'react'
import type {
  Event,
  EventCategory,
  LoginMode,
  Team,
} from '../types'
import { Pill, ProgressBar } from './ui'

type TabType = 'corporate' | 'university' | 'random' | 'teams'

export function Dashboard({
  loginMode,
  selectedEvent,
  selectedTeam,
  events,
  teams,
  onSelectEvent,
  onSelectTeam,
  onOpenEventDetail,
  onOpenTeamDetail,
}: {
  loginMode: LoginMode
  selectedEvent: Event
  selectedTeam: Team
  events: Event[]
  teams: Team[]
  onSelectEvent: (id: string) => void
  onSelectTeam: (id: string) => void
  onOpenEventDetail: (id: string) => void
  onOpenTeamDetail: (id: string) => void
}) {
  const [activeTab, setActiveTab] = useState<TabType>('corporate')

  const groupedEvents = useMemo(
    () =>
      events.reduce<Record<EventCategory, Event[]>>(
        (acc, evt) => {
          acc[evt.category].push(evt)
          return acc
        },
        { corporate: [], university: [], random: [] },
      ),
    [events],
  )

  const currentEvents = useMemo(() => {
    if (activeTab === 'teams') return []
    return groupedEvents[activeTab] || []
  }, [activeTab, groupedEvents])

  const tabLabels: Record<TabType, string> = {
    corporate: 'Corporate',
    university: 'University',
    random: 'Community',
    teams: 'Teams',
  }

  return (
    <>
      <div className="panel-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>
            Welcome back, {loginMode === 'team' ? 'Team lead' : 'Member'} — track events, teams, and
            collaboration in one place.
          </h2>
        </div>
        <div className="pill-row">
          <Pill label={loginMode === 'team' ? 'Team view' : 'Member view'} tone="accent" />
          <Pill label={`Events: ${events.length}`} tone="neutral" />
          <Pill label="Collab ready" tone="success" />
        </div>
      </div>

      {/* Tab Navigation Bar */}
      <div className="tab-navigation">
        <div className="tab-heading">Events</div>
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'corporate' ? 'active' : ''}`}
            onClick={() => setActiveTab('corporate')}
          >
            Corporate
            <span className="tab-count">{groupedEvents.corporate.length}</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'university' ? 'active' : ''}`}
            onClick={() => setActiveTab('university')}
          >
            University
            <span className="tab-count">{groupedEvents.university.length}</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'random' ? 'active' : ''}`}
            onClick={() => setActiveTab('random')}
          >
            Community
            <span className="tab-count">{groupedEvents.random.length}</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'teams' ? 'active' : ''}`}
            onClick={() => setActiveTab('teams')}
          >
            Teams
            <span className="tab-count">{teams.length}</span>
          </button>
        </div>
      </div>

      <div className="column">
        {/* Main Content Area */}
          <div className="content-view" key={activeTab}>
            {activeTab === 'teams' ? (
              <>
                {teams.length === 0 ? (
                  <div className="empty-state">
                    <p className="muted">No teams found.</p>
                  </div>
                ) : (
                  <div className="card-grid">
                    {teams.map((team) => (
                      <button
                        key={team.id}
                        className={team.id === selectedTeam.id ? 'team-card active' : 'team-card'}
                        onClick={() => {
                          onSelectTeam(team.id)
                          onOpenTeamDetail(team.id)
                        }}
                      >
                        {team.image && (
                          <img
                            src={team.image}
                            alt={team.name}
                            className="card-image"
                          />
                        )}
                        <div className="card-content">
                          <div className="card-top">
                            <div className="event-name small">{team.name}</div>
                            <Pill label={team.segment} tone="accent" />
                          </div>
                          <div className="muted">Lead: {team.lead}</div>
                          <p>{team.focus}</p>
                          <div className="muted">Availability: {team.availability}</div>
                          <div className="pill-row wrap">
                            {team.recentWins.map((win) => (
                              <Pill key={win} label={win} />
                            ))}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                {currentEvents.length === 0 ? (
                  <div className="empty-state">
                    <p className="muted">No {tabLabels[activeTab].toLowerCase()} events found.</p>
                  </div>
                ) : (
                  <div className="card-grid">
                    {currentEvents.map((evt) => (
                      <button
                        key={evt.id}
                        className={evt.id === selectedEvent.id ? 'event-card active' : 'event-card'}
                        onClick={() => {
                          onSelectEvent(evt.id)
                          onOpenEventDetail(evt.id)
                        }}
                      >
                        {evt.image && (
                          <img
                            src={evt.image}
                            alt={evt.name}
                            className="card-image"
                          />
                        )}
                        <div className="card-content">
                          <div className="card-top">
                            <div className="event-name">{evt.name}</div>
                            <Pill label={evt.dateRange} tone="neutral" />
                          </div>
                          <div className="muted">{evt.location}</div>
                          {evt.ticketPrice && (
                            <div style={{ fontWeight: 'bold', color: '#0066cc', marginBottom: '0.5rem' }}>
                              Ticket: ₹{evt.ticketPrice}
                            </div>
                          )}
                          <p>{evt.summary}</p>
                          <div className="progress-row">
                            <ProgressBar value={evt.progress} />
                            <span className="muted">{evt.progress}%</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
    </>
  )
}

