import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LoginPage from './landingPages/loginPage.jsx'
import HomePage from './mainPages/homePage.jsx'
import RegistrationPage from './landingPages/registrationPage.jsx'

function ToastNotification() {
  return (
    <div className="toast-container position-fixed top-0 end-0 p-3">
      <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
        <div className="toast-header">
          <strong className="me-auto">Pulse Tribe</strong>
        </div>
        <div className="toast-body">Invalid access. Please Login/Register First.</div>
      </div>
    </div>
  )
}

const loggedIn = localStorage.getItem('loggedIn') === 'true'
const currentPath = window.location.pathname
const isHomePath = currentPath === '/' || currentPath === '/home'
const knownPaths = ['/home']
let page = <LoginPage />

if (!loggedIn && knownPaths.includes(currentPath)) {
    page = <ToastNotification />
    window.setTimeout(() => {
      window.location.href = '/login';
    }, 2000);  
} 
else if (loggedIn && isHomePath) {
  page = <HomePage />
} 
else if (!loggedIn && currentPath === '/register') {
  page = <RegistrationPage />
} 
else if (loggedIn && currentPath === '/login') {
  page = <HomePage />
}




//Do not touch beyond this point

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {page}
  </StrictMode>,
)
