import { Pill } from './ui'

export function StorySection({ onStart }: { onStart: () => void }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Why EventConnect</p>
          <h1>One hub for teams, members, and every kind of event.</h1>
          <p className="lead">
            We bridge campus energy, corporate rigor, and community momentum. Build your crew,
            publish events, and keep collaborators in sync from request to payout.
          </p>
          <div className="chips">
            <Pill label="Campus build days" tone="accent" />
            <Pill label="Corporate summits" tone="neutral" />
            <Pill label="Community pop-ups" tone="success" />
          </div>
          <button className="primary" onClick={onStart}>
            Start with a login
          </button>
        </div>
        <div className="story-grid">
          <div className="stat-card">
            <h3>3 segments, one flow</h3>
            <p>Campus, corporate, and random events share a consistent collaboration flow.</p>
          </div>
          <div className="stat-card">
            <h3>Real-time handoffs</h3>
            <p>Requests, team decisions, member responses, and payment confirmations stay visible.</p>
          </div>
          <div className="stat-card">
            <h3>Teams stay clickable</h3>
            <p>Jump from any team to their active events and see who is staffing each slot.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

