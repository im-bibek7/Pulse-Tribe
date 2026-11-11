import './homePage.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const stats = [
  { label: 'Active tribes', value: '12', detail: '+2 this month' },
  { label: 'Connections', value: '248', detail: '+18 this week' },
  { label: 'Events joined', value: '06', detail: '2 coming up' },
];

const activity = [
  { name: 'Maya Chen', action: 'shared a new discussion', tribe: 'Design Circle', time: '12 min ago' },
  { name: 'Jordan Lee', action: 'joined your tribe', tribe: 'Weekend Runners', time: '1 hr ago' },
  { name: 'Priya Shah', action: 'posted an event reminder', tribe: 'Mindful Makers', time: '3 hrs ago' },
];

const suggestedTribes = [
  { name: 'Creative Coders', members: '1.8k members', topic: 'Technology' },
  { name: 'City Gardeners', members: '642 members', topic: 'Lifestyle' },
  { name: 'Indie Music Club', members: '928 members', topic: 'Music' },
];

const userName = localStorage.getItem('name');
const userEmail = localStorage.getItem('email');

function HomePage() {
  const navigate = useNavigate();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  function handleLogout() {
    localStorage.removeItem('loggedIn');
    navigate('/login');
  }

  return (
    <main className="home-page">
      <header className="home-header">
        <div>
          <p className="eyebrow">Your community space</p>
          <h1>Good morning, {userName}</h1>
          <p className="home-intro">Here is what is happening across your tribes today.</p>
        </div>
        <button className="primary-button" type="button" onClick={() => navigate('/post')}>Create a post</button>
        <button className="primary-button" type="button" onClick={() => navigate('/posts')}>View Posts</button>
      </header>

      <section className="stats-grid" aria-label="Community summary">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
            <span>{stat.detail}</span>
          </article>
        ))}
      </section>

      <div className="home-grid">
        <section className="activity-section" aria-labelledby="activity-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Stay connected</p>
              <h2 id="activity-heading">Recent activity</h2>
            </div>
            <button className="text-button" type="button" onClick={() => navigate('/posts')}>View all</button>
          </div>

          <div className="activity-list">
            {activity.map((item) => (
              <article className="activity-item" key={`${item.name}-${item.time}`}>
                <div className="avatar" aria-hidden="true">{item.name.charAt(0)}</div>
                <div className="activity-copy">
                  <p><strong>{item.name}</strong> {item.action}</p>
                  <span>{item.tribe}</span>
                </div>
                <time>{item.time}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="suggestions-section" aria-labelledby="suggestions-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Find your people</p>
              <h2 id="suggestions-heading">Suggested tribes</h2>
            </div>
          </div>

          <div className="suggestion-list">
            {suggestedTribes.map((tribe) => (
              <article className="suggestion-item" key={tribe.name}>
                <div>
                  <h3>{tribe.name}</h3>
                  <p>{tribe.members} <span>{tribe.topic}</span></p>
                </div>
                <button className="join-button" type="button">Join</button>
              </article>
            ))}
          </div>
        </section>
      </div>
      <br />
      <br />
      <center>
        <button
          className="primary-button"
          type="button"
          onClick={() => setShowLogoutDialog(true)}
        >
          Logout
        </button>
      </center>

    {showLogoutDialog && (
        <div className="logout-dialog-backdrop" role="presentation">
          <section
            className="logout-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
          >
            <div className="logout-dialog-icon" aria-hidden="true">!</div>
            <h2 id="logout-dialog-title">Log out of Pulse Tribe?</h2>
            <p>You can sign back in anytime to continue connecting with your tribes.</p>
            <div className="logout-dialog-actions">
              <button
                className="logout-cancel-button"
                type="button"
                onClick={() => setShowLogoutDialog(false)}
              >
                Cancel
              </button>
              <button className="logout-confirm-button" type="button" onClick={handleLogout}>
                Log out
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default HomePage;