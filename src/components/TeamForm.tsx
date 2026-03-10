import { useState } from 'react'
import type { Team } from '../types'

type TeamInput = Omit<Team, 'id'>

export function TeamForm({ 
  onSubmit, 
  initialData,
}: { 
  onSubmit: (data: TeamInput) => Promise<void>
  initialData?: Team
}) {
  const isEditing = !!initialData
  const [form, setForm] = useState<TeamInput>({
    name: initialData?.name || '',
    segment: initialData?.segment || 'Corporate',
    focus: initialData?.focus || '',
    lead: initialData?.lead || '',
    members: initialData?.members && initialData.members.length > 0 ? initialData.members : [''],
    availability: initialData?.availability || '',
    recentWins: initialData?.recentWins && initialData.recentWins.length > 0 ? initialData.recentWins : [''],
    image: initialData?.image || '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateField = <K extends keyof TeamInput>(key: K, value: TeamInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const updateArray = (key: 'members' | 'recentWins', idx: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === idx ? value : item)),
    }))
  }

  const addArrayItem = (key: 'members' | 'recentWins') => {
    setForm((prev) => ({
      ...prev,
      [key]: [...prev[key], ''],
    }))
  }

  const removeArrayItem = (key: 'members' | 'recentWins', idx: number) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== idx),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const cleaned: TeamInput = {
        ...form,
        members: form.members.filter((m) => m.trim()),
        recentWins: form.recentWins.filter((w) => w.trim()),
      }
      await onSubmit(cleaned)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create team')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">{isEditing ? 'Edit Team' : 'Create Team'}</p>
          <h2>{isEditing ? 'Update Team Details' : 'Add a New Team'}</h2>
          <p className="lead">{isEditing ? 'Update the team information below.' : 'Fill in the details to create a new team that can be assigned to events.'}</p>
        </div>
      </div>
      <form className="column" onSubmit={handleSubmit}>
        <div className="grid two">
          <label className="field">
            <span>Team Name *</span>
            <input 
              required 
              value={form.name} 
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Enter team name"
            />
          </label>
          <label className="field">
            <span>Segment *</span>
            <select
              required
              value={form.segment}
              onChange={(e) => updateField('segment', e.target.value as TeamInput['segment'])}
            >
              <option value="Corporate">Corporate</option>
              <option value="Campus">Campus</option>
              <option value="Community">Community</option>
            </select>
          </label>
        </div>
        <label className="field">
          <span>Focus Area (optional)</span>
          <input 
            value={form.focus} 
            onChange={(e) => updateField('focus', e.target.value)}
            placeholder="What does this team focus on?"
          />
        </label>
        <label className="field">
          <span>Team Lead (optional)</span>
          <input 
            value={form.lead} 
            onChange={(e) => updateField('lead', e.target.value)}
            placeholder="Name of the team lead"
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

        <div className="panel-header space-top">
          <div>
            <p className="eyebrow">Team Members (optional)</p>
            <p className="muted">Add team members</p>
          </div>
          <button className="ghost" type="button" onClick={() => addArrayItem('members')}>
            Add Member
          </button>
        </div>
        {form.members.length > 0 && (
          <div className="card-grid">
            {form.members.map((m, idx) => (
              <div key={idx} className="event-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="eyebrow">Member {idx + 1}</span>
                  {form.members.length > 1 && (
                    <button 
                      className="ghost" 
                      type="button" 
                      onClick={() => removeArrayItem('members', idx)}
                      style={{ fontSize: '12px' }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <label className="field">
                  <span>Member Name</span>
                  <input 
                    value={m} 
                    onChange={(e) => updateArray('members', idx, e.target.value)}
                    placeholder="Enter member name"
                  />
                </label>
              </div>
            ))}
          </div>
        )}

        <label className="field">
          <span>Availability (optional)</span>
          <input 
            value={form.availability} 
            onChange={(e) => updateField('availability', e.target.value)}
            placeholder="Team availability information"
          />
        </label>

        <div className="panel-header space-top">
          <div>
            <p className="eyebrow">Recent Wins (optional)</p>
            <p className="muted">Highlight team achievements</p>
          </div>
          <button className="ghost" type="button" onClick={() => addArrayItem('recentWins')}>
            Add Win
          </button>
        </div>
        {form.recentWins.length > 0 && (
          <div className="card-grid">
            {form.recentWins.map((w, idx) => (
              <div key={idx} className="event-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="eyebrow">Win {idx + 1}</span>
                  {form.recentWins.length > 1 && (
                    <button 
                      className="ghost" 
                      type="button" 
                      onClick={() => removeArrayItem('recentWins', idx)}
                      style={{ fontSize: '12px' }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <label className="field">
                  <span>Achievement</span>
                  <input 
                    value={w} 
                    onChange={(e) => updateArray('recentWins', idx, e.target.value)}
                    placeholder="Describe the achievement"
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
            disabled={submitting || !form.name.trim()}
          >
            {submitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Team' : 'Create Team')}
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
        </div>
      </form>
    </section>
  )
}
