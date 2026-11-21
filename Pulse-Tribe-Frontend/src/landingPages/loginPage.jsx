import '../css/loginPage.css';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';


function LoginPage({ onAuthenticated }) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const navigate = useNavigate();

function showLoginFail(error) {
  setToastMessage(error.response?.data?.error || 'Login failed. Please check your credentials.');
    setShowToast(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.email.value;
    const password = form.elements.password.value;


    try {
      const response = await axios.post('/session', { email, password });
      if (!response.data.user) throw new Error('Login response did not include a user');
      onAuthenticated(response.data.user);
      navigate('/home', { replace: true });
    } catch (error) {
      console.error('Login failed:', error.response?.status || error.message);
      showLoginFail(error);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Welcome to Pulse Tribe</h1>
        <center><p>Sign in to continue</p></center>

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          autoComplete="email"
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
        <Link to="/passwords/new">Forgot password?</Link>
        <button type="submit">Log in</button>        
      </form>
      <button type="button" className="btn btn-warning" onClick={() => navigate('/register')}>New user? Register here</button>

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
          <div className="toast-body">{toastMessage}</div>
        </div>
      </div>
    </main>
  );
}


export default LoginPage;