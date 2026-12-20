import { StrictMode, useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import axios from 'axios'
import './css/index.css'
import LoginPage from './landingPages/loginPage.jsx'
import ForgotPasswordPage from './landingPages/forgotPasswordPage.jsx'
import HomePage from './mainPages/homePage.jsx'
import RegistrationPage from './landingPages/registrationPage.jsx'
import PostsPage from './mainPages/postsPage.jsx'
import ViewPosts from './mainPages/viewPosts.jsx'
import PostDetail from './mainPages/postDetail.jsx'
import AuthenticatedLayout from './mainPages/authenticatedLayout.jsx'

function AppRoutes() {
  const [session, setSession] = useState({ status: 'checking', user: null })
  const [checkAttempt, setCheckAttempt] = useState(0)

  useEffect(() => {
    let active = true

    axios.get('/session').then(({ data }) => {
      if (!active) return
      if (!data.user) {
        setSession({ status: 'error', user: null })
        return
      }
      setSession({ status: 'authenticated', user: data.user })
    }).catch((error) => {
      if (!active) return
      if (error.response?.status === 401) {
        setSession({ status: 'anonymous', user: null })
      } else {
        console.error('Unable to verify session:', error)
        setSession({ status: 'error', user: null })
      }
    })

    return () => { active = false }
  }, [checkAttempt])

  const onUnauthenticated = useCallback(() => {
    setSession({ status: 'anonymous', user: null })
  }, [])

  if (session.status === 'checking') {
    return <main role="status">Checking your session...</main>
  }

  if (session.status === 'error') {
    return (
      <main>
        <p role="alert">Could not verify your session. Please try again.</p>
        <button type="button" onClick={() => {
          setSession({ status: 'checking', user: null })
          setCheckAttempt((attempt) => attempt + 1)
        }}>Retry</button>
      </main>
    )
  }

  const authenticated = session.status === 'authenticated'

  const routes = (
    <Routes>
      <Route path="/" element={<Navigate to={authenticated ? '/home' : '/login'} replace />} />
      <Route path="/login" element={authenticated ? <Navigate to="/home" replace /> : <LoginPage onAuthenticated={(user) => setSession({ status: 'authenticated', user })} />} />
      <Route path="/passwords/new" element={<ForgotPasswordPage />} />
      <Route path="/register" element={authenticated ? <Navigate to="/home" replace /> : <RegistrationPage onAuthenticated={(user) => setSession({ status: 'authenticated', user })} />} />
      <Route path="/home" element={authenticated ? <HomePage user={session.user} onLoggedOut={onUnauthenticated} /> : <Navigate to="/login" replace />} />
      <Route path="/post" element={authenticated ? <PostsPage onUnauthenticated={onUnauthenticated} /> : <Navigate to="/login" replace />} />
      <Route path="/posts" element={authenticated ? <ViewPosts user={session.user} onUnauthenticated={onUnauthenticated} /> : <Navigate to="/login" replace />} />
      <Route path="/posts/:id" element={authenticated ? <PostDetail onUnauthenticated={onUnauthenticated} /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to={authenticated ? '/home' : '/login'} replace />} />
    </Routes>
  )

  return authenticated ? (
    <AuthenticatedLayout user={session.user} onLoggedOut={onUnauthenticated}>
      {routes}
    </AuthenticatedLayout>
  ) : routes
}

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  // </StrictMode>,
)
