import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LoginPage from './landingPages/loginPage.jsx'
import HomePage from './mainPages/homePage.jsx'

const page = window.location.pathname === '/home' ? <HomePage /> : <LoginPage />

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {page}
  </StrictMode>,
)
