import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <h1 className="bg-secondary text-accent-foreground">Dashboard</h1>
  </StrictMode>
)
