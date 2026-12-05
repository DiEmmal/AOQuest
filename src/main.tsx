import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <div className="flex items-center justify-center h-screen bg-gray-100">

  <h1>Welcome to the Survey Web App</h1>

    </div>

  </StrictMode>,
)
