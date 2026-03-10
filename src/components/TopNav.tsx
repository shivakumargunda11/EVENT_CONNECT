type Page = 'story' | 'dashboard' | 'eventDetail' | 'teamDetail' | 'createEvent' | 'createTeam' | 'editEvent' | 'editTeam' | 'payment' | 'paymentSuccess' | 'profile' | 'timeline'

export function TopNav({
  page,
  onNav,
}: {
  page: Page
  onNav: (page: Page) => void
}) {
  const dashboardActive = page === 'dashboard' || page === 'eventDetail' || page === 'teamDetail'
  return (
    <div className="top-bar">
      <div className="brand">
        <div className="brand-mark">🔗</div>
        <div>
          <div className="brand-title">EventConnect</div>
          <div className="brand-subtitle">Campus • Corporate • Community</div>
        </div>
      </div>
      <nav className="nav">
            <button className={page === 'story' ? 'nav-btn active' : 'nav-btn'} onClick={() => onNav('story')}>
              Story
            </button>
            <button className={dashboardActive ? 'nav-btn active' : 'nav-btn'} onClick={() => onNav('dashboard')}>
              Dashboard
            </button>
            <button className={page === 'timeline' ? 'nav-btn active' : 'nav-btn'} onClick={() => onNav('timeline')}>
              Timeline
            </button>
            <button className={page === 'profile' ? 'nav-btn active' : 'nav-btn'} onClick={() => onNav('profile')}>
              My Profile
            </button>
        <button className={page === 'createEvent' ? 'nav-btn active' : 'nav-btn'} onClick={() => onNav('createEvent')}>
          Create event
        </button>
        <button className={page === 'createTeam' ? 'nav-btn active' : 'nav-btn'} onClick={() => onNav('createTeam')}>
          Create team
        </button>
      </nav>
    </div>
  )
}

