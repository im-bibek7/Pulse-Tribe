import { useState } from 'react';
import './loginPage.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function RegistrationPage() {
	const [error, setError] = useState('');
	const [showToast, setShowToast] = useState(false);
	const navigate = useNavigate();

    function showRegistrationSuccess() {
    setShowToast(true);
    localStorage.setItem('loggedIn', 'true');
    window.setTimeout(() => {
      navigate('/home');
    }, 1000);
  }

	async function handleSubmit(event) {
		event.preventDefault();
		const form = event.currentTarget;
		const {email,name, password,confirmPassword} = form.elements;

		if (password.value !== confirmPassword.value) {
			setError('Passwords do not match.');
			return;
		}
        try {
			const response = await axios.post('/v1/user/register', {
				user: {
					name: name.value,
					email: email.value,
					password: password.value,
				},
			});

		    if (response.status === 200 || response.status === 201) {
            localStorage.setItem('name', name.value);
            localStorage.setItem('email', email.value);
            showRegistrationSuccess();
      }
    } catch (error) {
      console.error('Login failed:', error);
      setError('Registration failed');
    }
	}

	return (
		<main className="login-page">
			<form className="login-card" onSubmit={handleSubmit}>
				<h1>Create your account</h1>
				<p>Join Pulse Tribe and find your people.</p>

				<label htmlFor="name">Full name</label>
				<input
					type="text"
					id="name"
					name="name"
					placeholder="Enter your full name"
					autoComplete="name"
					required
				/>

				<label htmlFor="email">Email address</label>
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
					placeholder="Create a password"
					autoComplete="new-password"
					minLength="8"
					required
				/>

				<label htmlFor="confirmPassword">Confirm password</label>
				<input
					type="password"
					id="confirmPassword"
					name="confirmPassword"
					placeholder="Repeat your password"
					autoComplete="new-password"
					minLength="8"
					required
				/>

				{error && <p className="form-error" role="alert">{error}</p>}
				<button type="submit" >Create account</button>
			</form>
            <button type="button" className="btn btn-warning" onClick={() => navigate('/login')}>Already have an account? Login</button>
		</main>
	);
}

export default RegistrationPage