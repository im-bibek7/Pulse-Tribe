import './homePage.css';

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
  return (
    <main className="home-page">
      <header className="home-header">
        <div>
          <p className="eyebrow">Your community space</p>
          <h1>Good morning, {userName}</h1>
          <p className="home-intro">Here is what is happening across your tribes today.</p>
        </div>
        <button className="primary-button" type="button">Create a tribe</button>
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
            <button className="text-button" type="button">View all</button>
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
          onClick={() => {
            if (window.confirm('Are you sure you want to log out?')) {
              localStorage.removeItem('loggedIn');
              window.location.href = '/login';
            }
          }}
        >
          Logout
        </button>
      </center>
    </main>
  );
}

export default HomePage;