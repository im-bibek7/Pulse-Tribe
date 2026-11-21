import axios from 'axios';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../css/authenticatedLayout.css';

function AuthenticatedLayout({ user, onLoggedOut, children }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await axios.delete('/session');
      onLoggedOut();
      navigate('/login', { replace: true });
    } catch (error) {
      if (error.response?.status === 401) {
        onLoggedOut();
        navigate('/login', { replace: true });
        return;
      }
      console.error('Logout failed:', error);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <>
      <header className="site-menu">
        <NavLink className="site-brand" to="/home" aria-label="Pulse Tribe home">
          <span className="site-brand-mark" aria-hidden="true">P</span>
          <span>Pulse Tribe</span>
        </NavLink>
        <nav className="site-navigation" aria-label="Main navigation">
          <NavLink className={({ isActive }) => isActive ? 'site-link active' : 'site-link'} to="/home">Home</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'site-link active' : 'site-link'} to="/posts">Posts</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'site-link active' : 'site-link'} to="/post">Create post</NavLink>
        </nav>
        <div className="site-account">
          <span className="site-user">{user.name || user.email}</span>
          <button className="site-logout" type="button" onClick={handleLogout} disabled={loggingOut}>
            {loggingOut ? 'Logging out...' : 'Log out'}
          </button>
        </div>
      </header>
      {children}
    </>
  );
}

export default AuthenticatedLayout;