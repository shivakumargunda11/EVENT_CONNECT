import { useState } from 'react'
import type { Opening, Event, Team } from '../types'

type EventInput = Pick<
  Event,
  'name' | 'category' | 'location' | 'dateRange' | 'summary' | 'teamId' | 'attendees' | 'milestones' | 'openings' | 'image' | 'ticketPrice'
>

const createEmptyOpening = (idx: number): Opening => ({
  id: `opening-${Date.now()}-${idx}`,
  role: '',
  budget: '',
  requirements: '',
  mode: 'onsite',
})

export function EventForm({
  teams,
  onSubmit,
  initialData,
}: {
  teams: Team[]
  onSubmit: (data: EventInput) => Promise<void>
  initialData?: Event
}) {
  const isEditing = !!initialData
  const [form, setForm] = useState<EventInput>({
    name: initialData?.name || '',
    category: initialData?.category || 'corporate',
    location: initialData?.location || '',
    dateRange: initialData?.dateRange || '',
    summary: initialData?.summary || '',
    teamId: initialData?.teamId || (teams[0]?.id ?? ''),
    attendees: initialData?.attendees || '',
    image: initialData?.image || '',
    ticketPrice: initialData?.ticketPrice || 500,
    milestones: initialData?.milestones && initialData.milestones.length > 0
      ? initialData.milestones
      : [{ label: '', done: false, eta: '' }],
    openings: initialData?.openings && initialData.openings.length > 0
      ? initialData.openings
      : [createEmptyOpening(0)],
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateField = <K extends keyof EventInput>(key: K, value: EventInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const updateMilestone = (idx: number, key: 'label' | 'eta' | 'done', value: string | boolean) => {
    setForm((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m, i) => (i === idx ? { ...m, [key]: value } : m)),
    }))
  }

  const addMilestone = () => {
    setForm((prev) => ({
      ...prev,
      milestones: [...prev.milestones, { label: '', done: false, eta: '' }],
    }))
  }

  const removeMilestone = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== idx),
    }))
  }

  const updateOpening = (idx: number, key: keyof Opening, value: string) => {
    setForm((prev) => ({
      ...prev,
      openings: prev.openings.map((o, i) => (i === idx ? { ...o, [key]: value } : o)),
    }))
  }

  const addOpening = () => {
    setForm((prev) => ({
      ...prev,
      openings: [...prev.openings, createEmptyOpening(prev.openings.length)],
    }))
  }

  const removeOpening = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      openings: prev.openings.filter((_, i) => i !== idx),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const cleanedForm = {
        ...form,
        milestones: form.milestones.filter((m) => m.label.trim() || m.eta.trim()),
        openings: form.openings.filter((o) => o.role.trim() || o.budget.trim() || o.requirements.trim()),
      }
      await onSubmit(cleanedForm)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create event')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">{isEditing ? 'Edit Event' : 'Create Event'}</p>
          <h2>{isEditing ? 'Update Event Details' : 'Add a New Event'}</h2>
          <p className="lead">{isEditing ? 'Update the event information below.' : 'Fill in the details to create a new event.'}</p>
        </div>
      </div>
      <form className="column" onSubmit={handleSubmit}>
        <div className="grid two">
          <label className="field">
            <span>Event Name *</span>
            <input 
              required 
              value={form.name} 
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Enter event name"
            />
          </label>
          <label className="field">
            <span>Category *</span>
            <select 
              required
              value={form.category} 
              onChange={(e) => updateField('category', e.target.value as Event['category'])}
            >
              <option value="corporate">Corporate</option>
              <option value="university">University</option>
              <option value="random">Community / Pop-up</option>
            </select>
          </label>
        </div>
        <div className="grid two">
          <label className="field">
            <span>Location *</span>
            <input 
              required
              value={form.location} 
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="Enter location"
            />
          </label>
          <label className="field">
            <span>Date *</span>
            <input
              required
              type="date"
              value={form.dateRange}
              onChange={(e) => updateField('dateRange', e.target.value)}
            />
          </label>
        </div>
        <label className="field">
          <span>Summary *</span>
          <textarea 
            required
            value={form.summary} 
            onChange={(e) => updateField('summary', e.target.value)}
            placeholder="Describe the event..."
            rows={4}
          />
        </label>
        <label className="field">
          <span>Attendees (optional)</span>
          <input 
            value={form.attendees} 
            onChange={(e) => updateField('attendees', e.target.value)}
            placeholder="Expected number of attendees"
          />
        </label>
        <label className="field">
          <span>Image URL (optional)</span>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={form.image || ''}
            onChange={(e) => updateField('image', e.target.value)}
          />
        </label>
        <div className="grid two">
          <label className="field">
            <span>Ticket Price (₹) *</span>
            <input
              required
              type="number"
              min="0"
              step="10"
              value={form.ticketPrice || ''}
              onChange={(e) => updateField('ticketPrice', Number(e.target.value) || 0)}
              placeholder="Enter ticket price in ₹"
            />
          </label>
          <label className="field">
            <span>Assign Team *</span>
            <select 
              required
              value={form.teamId} 
              onChange={(e) => updateField('teamId', e.target.value)}
            >
              {teams.length === 0 ? (
                <option value="">No teams available - create a team first</option>
              ) : (
                teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.segment})
                  </option>
                ))
              )}
            </select>
          </label>
        </div>

        <div className="panel-header space-top">
          <div>
            <p className="eyebrow">Milestones (optional)</p>
            <p className="muted">Track event milestones and deadlines</p>
          </div>
          <button className="ghost" type="button" onClick={addMilestone}>
            Add Milestone
          </button>
        </div>
        {form.milestones.length > 0 && (
          <div className="card-grid">
            {form.milestones.map((m, idx) => (
              <div key={idx} className="event-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="eyebrow">Milestone {idx + 1}</span>
                  {form.milestones.length > 1 && (
                    <button 
                      className="ghost" 
                      type="button" 
                      onClick={() => removeMilestone(idx)}
                      style={{ fontSize: '12px' }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <label className="field">
                  <span>Label</span>
                  <input 
                    value={m.label} 
                    onChange={(e) => updateMilestone(idx, 'label', e.target.value)}
                    placeholder="Milestone description"
                  />
                </label>
                <label className="field">
                  <span>ETA</span>
                  <input 
                    value={m.eta} 
                    onChange={(e) => updateMilestone(idx, 'eta', e.target.value)}
                    placeholder="Expected completion date"
                  />
                </label>
                <label className="field">
                  <span>Status</span>
                  <select
                    value={m.done ? 'done' : 'pending'}
                    onChange={(e) => updateMilestone(idx, 'done', e.target.value === 'done')}
                  >
                    <option value="pending">Pending</option>
                    <option value="done">Done</option>
                  </select>
                </label>
              </div>
            ))}
          </div>
        )}

        <div className="panel-header space-top">
          <div>
            <p className="eyebrow">Openings (optional)</p>
            <p className="muted">Add job openings or positions for this event</p>
          </div>
          <button className="ghost" type="button" onClick={addOpening}>
            Add Opening
          </button>
        </div>
        {form.openings.length > 0 && (
          <div className="card-grid">
            {form.openings.map((o, idx) => (
              <div key={idx} className="event-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="eyebrow">Opening {idx + 1}</span>
                  {form.openings.length > 1 && (
                    <button 
                      className="ghost" 
                      type="button" 
                      onClick={() => removeOpening(idx)}
                      style={{ fontSize: '12px' }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <label className="field">
                  <span>Role</span>
                  <input 
                    value={o.role} 
                    onChange={(e) => updateOpening(idx, 'role', e.target.value)}
                    placeholder="Job title or role"
                  />
                </label>
                <label className="field">
                  <span>Budget</span>
                  <input
                    placeholder="₹5,000 or ₹5,000 stipend"
                    value={o.budget}
                    onChange={(e) => updateOpening(idx, 'budget', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Mode</span>
                  <select 
                    value={o.mode} 
                    onChange={(e) => updateOpening(idx, 'mode', e.target.value)}
                  >
                    <option value="onsite">Onsite</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="remote">Remote</option>
                  </select>
                </label>
                <label className="field">
                  <span>Requirements</span>
                  <textarea
                    value={o.requirements}
                    onChange={(e) => updateOpening(idx, 'requirements', e.target.value)}
                    placeholder="Job requirements and qualifications"
                    rows={3}
                  />
                </label>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="muted" style={{ color: 'var(--error, #d32f2f)', padding: '12px', background: 'var(--error-bg, #ffebee)', borderRadius: '4px' }}>
            Error: {error}
          </div>
        )}
        <div className="action-row" style={{ justifyContent: 'flex-start', gap: 12, marginTop: '24px' }}>
          <button 
            className="primary" 
            type="submit" 
            disabled={submitting || !teams.length || !form.name.trim() || !form.location.trim() || !form.dateRange.trim() || !form.summary.trim()}
          >
            {submitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Event' : 'Create Event')}
          </button>
          {isEditing && (
            <button 
              className="ghost" 
              type="button"
              onClick={() => window.history.back()}
              disabled={submitting}
            >
              Cancel
            </button>
          )}
          {!teams.length && (
            <span className="muted">Please create a team first to assign this event.</span>
          )}
        </div>
      </form>
    </section>
  )
}
