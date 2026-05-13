import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import NavigationBar from './components/Fragment/NavigationBar'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavigationBar />
    <SignUpPage />
    <LoginPage />
  </StrictMode>,
)
