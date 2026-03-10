import type { Event } from '../types'
import { categoryLabels } from '../data'
import { Pill } from './ui'

export function Timeline({ events, onEventClick }: { events: Event[]; onEventClick: (eventId: string) => void }) {
  // Sort events by date in ascending order
  const sortedEvents = [...events].sort((a, b) => {
    const dateA = new Date(a.dateRange.split(' - ')[0] || a.dateRange).getTime()
    const dateB = new Date(b.dateRange.split(' - ')[0] || b.dateRange).getTime()
    return dateA - dateB
  })

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString.split(' - ')[0] || dateString)
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    } catch {
      return dateString
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Timeline</p>
          <h2>All Events by Date</h2>
        </div>
      </div>

      <div className="timeline-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {sortedEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            <p>No events found.</p>
          </div>
        ) : (
          <div className="timeline-list">
            {sortedEvents.map((event, index) => (
              <div 
                key={event.id} 
                className="timeline-item"
                style={{
                  display: 'flex',
                  gap: '2rem',
                  padding: '1.5rem',
                  borderLeft: index < sortedEvents.length - 1 ? '2px solid #ddd' : 'none',
                  marginBottom: '1rem',
                  position: 'relative',
                }}
              >
                <div style={{ minWidth: '120px', flexShrink: 0 }}>
                  <div style={{ 
                    fontWeight: 'bold', 
                    color: '#0066cc',
                    marginBottom: '0.5rem'
                  }}>
                    {formatDate(event.dateRange)}
                  </div>
                </div>

                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => onEventClick(event.id)}>
                  <div style={{ display: 'flex', alignItems: 'start', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0, flex: 1 }}>{event.name}</h3>
                    <Pill label={categoryLabels[event.category]} tone="accent" />
                  </div>
                  <p style={{ color: '#666', margin: '0.5rem 0' }}>{event.summary}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9em', color: '#666' }}>
                    <span>📍 {event.location}</span>
                    {event.ticketPrice && (
                      <span>💰 ${event.ticketPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

