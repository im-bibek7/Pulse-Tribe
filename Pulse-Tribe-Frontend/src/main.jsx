import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './index.css'
import LoginPage from './landingPages/loginPage.jsx'
import HomePage from './mainPages/homePage.jsx'
import RegistrationPage from './landingPages/registrationPage.jsx'
import PostsPage from './mainPages/postsPage.jsx'
import ViewPosts from './mainPages/viewPosts.jsx'

function AppRoutes() {
  useLocation();
  const loggedIn = localStorage.getItem('loggedIn') === 'true';

  return (
    <Routes>
      <Route path="/" element={<Navigate to={loggedIn ? '/home' : '/login'} replace />} />
      <Route path="/login" element={loggedIn ? <Navigate to="/home" replace /> : <LoginPage />} />
      <Route path="/register" element={loggedIn ? <Navigate to="/home" replace /> : <RegistrationPage />} />
      <Route path="/home" element={loggedIn ? <HomePage /> : <Navigate to="/login" replace />} />
      <Route path="/post" element={loggedIn ? <PostsPage /> : <Navigate to="/login" replace />} />
      <Route path="/posts" element={loggedIn ? <ViewPosts /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to={loggedIn ? '/home' : '/login'} replace />} />
    </Routes>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
)
