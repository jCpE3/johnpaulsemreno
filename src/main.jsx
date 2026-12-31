import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './index.css'
import Shell from './Shell.jsx'

// Weak devices get the lighter look (see "html.lite" in index.css)
if ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4) {
  document.documentElement.classList.add('lite')
}

// Only the opening screen is loaded up front. The page itself loads right after (see Shell.jsx).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Shell />
  </StrictMode>,
)
