import './loginPage.css';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function LoginPage() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const navigate = useNavigate();

function showLoginSuccess() {
    setToastMessage('Login successful. Welcome back!');
    setShowToast(true);
    localStorage.setItem('loggedIn', 'true');
    window.setTimeout(() => {
      navigate('/home');
    }, 500);
  }

function showLoginFail(error) {
  setToastMessage(error.response?.data?.message || 'Login failed. Please check your credentials.');
    setShowToast(true);
    console.log(error);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.email.value;
    const password = form.elements.password.value;


    try {
      const response = await axios.post('/v1/user/login', { email, password });

      if (response.status === 200) {
        // console.log('Login success',response.data);
         localStorage.setItem('name', response.data.name);
         localStorage.setItem('email', response.data.email);
        showLoginSuccess();
      }
    } catch (error) {
      console.error('Login failed:', error);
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