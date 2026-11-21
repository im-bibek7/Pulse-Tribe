import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/loginPage.css';

function ForgotPasswordPage() {
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Password reset requests are not connected yet. Please contact support.');
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Forgot password?</h1>
        <p>Enter your email address to reset your password.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          <button type="submit">Send reset link</button>
        </form>

        {message && <p role="status">{message}</p>}
        <Link to="/login">Back to login</Link>
      </section>
    </main>
  );
}

export default ForgotPasswordPage;
