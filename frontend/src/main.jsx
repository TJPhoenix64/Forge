import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CreateNodePage from './pages/CreateNodePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CreateNodePage />
  </StrictMode>,
)
