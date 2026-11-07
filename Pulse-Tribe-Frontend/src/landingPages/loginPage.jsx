import './loginPage.css';
import axios from 'axios';

const USE_MOCK_LOGIN = true;

function LoginPage() {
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
    </main>
  );
}


function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const username = form.elements.username.value;
  const password = form.elements.password.value;

  if (USE_MOCK_LOGIN) {
    console.log('Test login successful for:', username);
    window.location.href = '/home';
    return;
  }

  axios
    .post('/v1/user/login', { username, password })
    .then((response) => {
      if (response.status === 200) {
        window.location.href = '/home';
      }
    })
    .catch((error) => {
      console.error('Login failed:', error);
    });
}


export default LoginPage;