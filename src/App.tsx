import { useEffect, useMemo, useState } from 'react'
import { Dashboard } from './components/Dashboard'
import { EventDetail } from './components/EventDetail'
import { EventForm } from './components/EventForm'
import { StorySection } from './components/StorySection'
import { TeamDetail } from './components/TeamDetail'
import { TeamForm } from './components/TeamForm'
import { TopNav } from './components/TopNav'
import { PaymentPage } from './components/PaymentPage'
import { PaymentSuccess } from './components/PaymentSuccess'
import { Profile } from './components/Profile'
import { Timeline } from './components/Timeline'
import { ChatBot } from './components/ChatBot'
import type { CollaborationRequest, Event, LoginMode, Opening, RequestStatus, Team } from './types'

type Page =
  | 'story'
  | 'dashboard'
  | 'eventDetail'
  | 'teamDetail'
  | 'createEvent'
  | 'createTeam'
  | 'editEvent'
  | 'editTeam'
  | 'payment'
  | 'paymentSuccess'
  | 'profile'
  | 'timeline'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export default function App() {
  const [page, setPage] = useState<Page>('story')
  const [loginMode] = useState<LoginMode>('member')
  const [events, setEvents] = useState<Event[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null)
  const [requests, setRequests] = useState<CollaborationRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [paymentData, setPaymentData] = useState<{
    event: Event
    ticketId: string
    paymentId: string
    ticketPrice: number
  } | null>(null)

  const reload = async () => {
    setLoading(true)
    try {
      const [eventsRes, teamsRes] = await Promise.all([
        fetch(`${API_BASE}/events`),
        fetch(`${API_BASE}/teams`),
      ])
      if (!eventsRes.ok || !teamsRes.ok) throw new Error('Failed to load data from API')
      const [eventsData, teamsData] = await Promise.all([eventsRes.json(), teamsRes.json()])
      setEvents(eventsData)
      setTeams(teamsData)
      if (!selectedEventId && eventsData.length) setSelectedEventId(eventsData[0].id)
      if (!selectedTeamId && teamsData.length) setSelectedTeamId(teamsData[0].id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    void reload()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectedEvent = useMemo(
    () => events.find((evt) => evt.id === selectedEventId) ?? null,
    [events, selectedEventId],
  )
  const selectedTeam = useMemo(
    () => teams.find((team) => team.id === selectedTeamId) ?? null,
    [teams, selectedTeamId],
  )

  const activeRequest = selectedEvent
    ? requests.find((req) => req.eventId === selectedEvent.id)
    : undefined

  const handleSendRequest = (opening: Opening) => {
    if (!selectedEvent) return
    const newRequest: CollaborationRequest = {
      id: `${opening.id}-${Date.now()}`,
      eventId: selectedEvent.id,
      openingId: opening.id,
      requester: loginMode,
      status: 'pending',
      note: `Request sent for "${opening.role}" on ${selectedEvent.name}`,
      paymentRequired: true,
      paymentStatus: 'unpaid',
    }
    setRequests((prev) => [newRequest, ...prev.filter((r) => r.eventId !== selectedEvent.id)])
  }

  const handleTeamDecision = (status: Extract<RequestStatus, 'team-accepted' | 'team-declined'>) => {
    if (!activeRequest) return
    setRequests((prev) => prev.map((r) => (r.id === activeRequest.id ? { ...r, status } : r)))
  }

  const handleMemberDecision = (accept: boolean) => {
    if (!activeRequest) return
    setRequests((prev) =>
      prev.map((r) =>
        r.id === activeRequest.id
          ? { ...r, status: accept ? 'member-accepted' : 'member-declined' }
          : r,
      ),
    )
  }

  const handlePayment = () => {
    if (!activeRequest) return
    setRequests((prev) =>
      prev.map((r) =>
        r.id === activeRequest.id ? { ...r, paymentStatus: 'paid', status: 'confirmed' } : r,
      ),
    )
  }

  const handleNav = (target: Page) => setPage(target)
  const openEventDetail = (id: string) => {
    setSelectedEventId(id)
    const evt = events.find((e) => e.id === id)
    if (evt) setSelectedTeamId(evt.teamId)
    setPage('eventDetail')
  }
  const openTeamDetail = (id: string) => {
    setSelectedTeamId(id)
    const teamEvent = events.find((evt) => evt.teamId === id)
    if (teamEvent) setSelectedEventId(teamEvent.id)
    setPage('teamDetail')
  }

  const handleBuyTicket = (event: Event) => {
    const ticketPrice = event.ticketPrice || 500
    setPaymentData({
      event,
      ticketId: '',
      paymentId: '',
      ticketPrice,
    })
    setPage('payment')
  }

  const handlePaymentComplete = (paymentInfo: { ticketId: string; paymentId: string }) => {
    if (!paymentData) return
    setPaymentData({
      ...paymentData,
      ticketId: paymentInfo.ticketId,
      paymentId: paymentInfo.paymentId,
    })
    setPage('paymentSuccess')
  }

  return (
    <div className="app-shell">
      <TopNav page={page} onNav={handleNav} />

      {loading && (
        <section className="panel">
          <p className="eyebrow">Loading</p>
          <p className="lead">Fetching events and teams from the database...</p>
        </section>
      )}
      {error && (
        <section className="panel">
          <p className="eyebrow">Error</p>
          <p className="lead">{error}</p>
        </section>
      )}
      {!loading && !error && !events.length && (
        <section className="panel">
          <p className="eyebrow">No data</p>
          <p className="lead">No events found in the database.</p>
        </section>
      )}

      {page === 'story' && <StorySection onStart={() => setPage('dashboard')} />}
      {page === 'payment' && paymentData && (
        <PaymentPage
          event={paymentData.event}
          onPaymentComplete={handlePaymentComplete}
          onCancel={() => {
            setPaymentData(null)
            setPage('dashboard')
          }}
        />
      )}
      {page === 'paymentSuccess' && paymentData && (
        <PaymentSuccess
          event={paymentData.event}
          ticketId={paymentData.ticketId}
          paymentId={paymentData.paymentId}
          ticketPrice={paymentData.ticketPrice}
          onBack={() => {
            setPaymentData(null)
            setPage('dashboard')
          }}
        />
      )}
      {page === 'profile' && <Profile />}
      {page === 'timeline' && (
        <Timeline
          events={events}
          onEventClick={(eventId) => {
            setSelectedEventId(eventId)
            const evt = events.find((e) => e.id === eventId)
            if (evt) setSelectedTeamId(evt.teamId)
            setPage('eventDetail')
          }}
        />
      )}
      {page === 'dashboard' && selectedEvent && selectedTeam && (
        <section className="panel">
          <Dashboard
            loginMode={loginMode}
            selectedEvent={selectedEvent}
            onSelectEvent={setSelectedEventId}
            selectedTeam={selectedTeam}
            onSelectTeam={(teamId) => {
              setSelectedTeamId(teamId)
              const teamEvent = events.find((evt) => evt.teamId === teamId)
              if (teamEvent) setSelectedEventId(teamEvent.id)
            }}
            events={events}
            teams={teams}
            onOpenEventDetail={openEventDetail}
            onOpenTeamDetail={openTeamDetail}
          />
        </section>
      )}
      {page === 'eventDetail' && selectedEvent && selectedTeam && (
        <section className="panel">
          <EventDetail
            event={selectedEvent}
            team={selectedTeam}
            request={activeRequest}
            loginMode={loginMode}
            onSendRequest={handleSendRequest}
            onTeamDecision={handleTeamDecision}
            onMemberDecision={handleMemberDecision}
            onPay={handlePayment}
            onBack={() => setPage('dashboard')}
            onOpenTeamDetail={openTeamDetail}
            onBuyTicket={handleBuyTicket}
            onEdit={(event) => {
              setSelectedEventId(event.id)
              setPage('editEvent')
            }}
          />
        </section>
      )}
      {page === 'teamDetail' && selectedTeam && (
        <section className="panel">
          <TeamDetail
            team={selectedTeam}
            events={events.filter((evt) => evt.teamId === selectedTeam.id)}
            onOpenEventDetail={openEventDetail}
            onBack={() => setPage('dashboard')}
            onEdit={(team) => {
              setSelectedTeamId(team.id)
              setPage('editTeam')
            }}
          />
        </section>
      )}
      {page === 'createEvent' && (
        <section className="panel">
          <EventForm
            teams={teams}
            onSubmit={async (data) => {
              try {
                const res = await fetch(`${API_BASE}/events`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data),
                })
                if (!res.ok) {
                  const body = await res.json().catch(() => ({}))
                  const errorMessage = body.error || `Failed to create event (${res.status} ${res.statusText})`
                  throw new Error(errorMessage)
                }
                const created: Event = await res.json()
                await reload()
                setSelectedEventId(created.id)
                setSelectedTeamId(created.teamId)
                setPage('eventDetail')
              } catch (err) {
                if (err instanceof TypeError && err.message.includes('fetch')) {
                  throw new Error('Network error: Could not connect to server. Please check if the backend is running.')
                }
                throw err
              }
            }}
          />
        </section>
      )}
      {page === 'editEvent' && selectedEvent && (
        <section className="panel">
          <div style={{ marginBottom: '1rem' }}>
            <button className="ghost" onClick={() => setPage('eventDetail')}>
              ← Back to Event
            </button>
          </div>
          <EventForm
            teams={teams}
            initialData={selectedEvent}
            onSubmit={async (data) => {
              try {
                const res = await fetch(`${API_BASE}/events/${selectedEvent.id}`, {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data),
                })
                if (!res.ok) {
                  const body = await res.json().catch(() => ({}))
                  const errorMessage = body.error || `Failed to update event (${res.status} ${res.statusText})`
                  throw new Error(errorMessage)
                }
                const updated: Event = await res.json()
                await reload()
                setSelectedEventId(updated.id)
                setSelectedTeamId(updated.teamId)
                setPage('eventDetail')
              } catch (err) {
                if (err instanceof TypeError && err.message.includes('fetch')) {
                  throw new Error('Network error: Could not connect to server. Please check if the backend is running.')
                }
                throw err
              }
            }}
          />
        </section>
      )}
      {page === 'createTeam' && (
        <section className="panel">
          <TeamForm
            onSubmit={async (data) => {
              const res = await fetch(`${API_BASE}/teams`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
              })
              if (!res.ok) {
                const body = await res.json().catch(() => ({}))
                throw new Error(body.error || 'Failed to create team')
              }
              const created: Team = await res.json()
              await reload()
              setSelectedTeamId(created.id)
              setPage('teamDetail')
            }}
          />
        </section>
      )}
      {page === 'editTeam' && selectedTeam && (
        <section className="panel">
          <div className="panel-header">
            <button className="ghost" onClick={() => setPage('teamDetail')} style={{ marginBottom: '1rem' }}>
              ← Back to Team
            </button>
          </div>
          <TeamForm
            initialData={selectedTeam}
            onSubmit={async (data) => {
              const res = await fetch(`${API_BASE}/teams/${selectedTeam.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
              })
              if (!res.ok) {
                const body = await res.json().catch(() => ({}))
                throw new Error(body.error || 'Failed to update team')
              }
              const updated: Team = await res.json()
              await reload()
              setSelectedTeamId(updated.id)
              setPage('teamDetail')
            }}
          />
        </section>
      )}
      <ChatBot />
    </div>
  )
}

