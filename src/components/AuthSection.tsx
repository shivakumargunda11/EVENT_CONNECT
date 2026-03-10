import type { FormEvent } from 'react'
import type { LoginMode } from '../types'

export function AuthSection({
  mode,
  onModeChange,
  formState,
  onChange,
  onSubmit,
}: {
  mode: LoginMode
  onModeChange: (value: LoginMode) => void
  formState: { name: string; email: string }
  onChange: (field: 'name' | 'email', value: string) => void
  onSubmit: (evt: FormEvent) => void
}) {
  return (
    <section className="panel">
      <div className="panel-header split">
        <div>
          <p className="eyebrow">Login or Sign up</p>
          <h2>Choose your lane: Team or Member</h2>
          <p className="lead">
            Team leads can publish openings. Members can request to collaborate, track approvals, and
            complete payments once an offer is accepted.
          </p>
          <div className="toggle">
            <button className={mode === 'member' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => onModeChange('member')}>
              Member sign in
            </button>
            <button className={mode === 'team' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => onModeChange('team')}>
              Team sign in
            </button>
          </div>
        </div>
        <form className="auth-card" onSubmit={onSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              required
              placeholder="Alex Doe"
              value={formState.name}
              onChange={(e) => onChange('name', e.target.value)}
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              required
              type="email"
              placeholder="you@example.com"
              value={formState.email}
              onChange={(e) => onChange('email', e.target.value)}
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input required type="password" placeholder="••••••••" />
          </label>
          <button className="primary" type="submit">
            {mode === 'member' ? 'Continue as member' : 'Continue as team'}
          </button>
        </form>
      </div>
    </section>
  )
}

