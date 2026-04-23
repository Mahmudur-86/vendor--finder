/* ─────────────────────────────────────────────────────────────
   main.jsx
   React entry point. Mounts the app into #root and wraps it
   with ThemeProvider so every component can access the current
   dark/light mode via useTheme().
───────────────────────────────────────────────────────────── */

// StrictMode activates extra runtime warnings during development
import { StrictMode } from 'react'
// createRoot is the React 18 API for mounting the app into the DOM
import { createRoot } from 'react-dom/client'
// ThemeProvider wraps the whole tree so useTheme() works everywhere
import { ThemeProvider } from './context/ThemeContext'
// Root application component
import App from './App.jsx'
// Global base styles (resets, fonts, scrollbar, etc.)
import './index.css'

// Mount the React tree into the <div id="root"> element in index.html
createRoot(document.getElementById('root')).render(
  // StrictMode renders components twice in dev to catch side-effect bugs
  <StrictMode>
    {/* ThemeProvider makes useTheme() available to the entire tree */}
    <ThemeProvider>
      {/* App is the root component that handles routing and global state */}
      <App />
    </ThemeProvider>
  </StrictMode>,
)
