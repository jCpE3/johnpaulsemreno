import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './index.css'
import Shell from './Shell.jsx'

// Only the opening screen is loaded up front. The page itself loads right after (see Shell.jsx).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Shell />
  </StrictMode>,
)
