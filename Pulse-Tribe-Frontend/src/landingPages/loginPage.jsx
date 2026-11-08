import './loginPage.css';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

const mock_login = true;

function LoginPage() {
  const [showToast, setShowToast] = useState(false);

  function showLoginSuccess() {
    setShowToast(true);
    window.setTimeout(() => {
      window.location.href = '/home';
    }, 1200);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const username = form.elements.username.value;
    const password = form.elements.password.value;

    if (mock_login) {
      console.log('Test login successful for:', username);
      showLoginSuccess();
      return;
    }

    try {
      const response = await axios.post('/v1/user/login', { username, password });

      if (response.status === 200) {
        showLoginSuccess();
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Welcome to Pulse Tribe</h1>
        <center><p>Sign in to continue</p></center>

        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter your username"
          autoComplete="username"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />

        <button type="submit">Log in</button>
      </form>

      <div className="toast-container position-fixed top-0 end-0 p-3">
        <div
          className={`toast ${showToast ? 'show' : ''}`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="toast-header">
            <strong className="me-auto">Pulse Tribe</strong>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setShowToast(false)}
            />
          </div>
          <div className="toast-body">Login successful. Welcome back!</div>
        </div>
      </div>
    </main>
  );
}


export default LoginPage;