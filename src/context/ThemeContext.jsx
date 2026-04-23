/* ─────────────────────────────────────────────────────────────
   context/ThemeContext.jsx
   Global theme context — provides `theme` ('dark' | 'light')
   and `toggleTheme` to every component in the tree.
   Persists the user's preference to localStorage so it
   survives page refreshes.
───────────────────────────────────────────────────────────── */

// createContext creates the context object; useContext reads it in consumers
// useState holds the current theme string; useEffect syncs it to localStorage
import { createContext, useContext, useState, useEffect } from 'react'

// Create the context with a safe default so consumers never get undefined
const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => {} })

/**
 * ThemeProvider — wrap the app root with this to make
 * `useTheme()` available everywhere.
 */
export function ThemeProvider({ children }) {
  // Read saved preference from localStorage on first render; fall back to 'dark'
  const [theme, setTheme] = useState(
    () => localStorage.getItem('vf-theme') || 'dark'
  )

  // Persist the theme to localStorage and update the <html> data attribute whenever theme changes
  useEffect(() => {
    // Save the current theme so it survives a page refresh
    localStorage.setItem('vf-theme', theme)
    // Apply a data attribute on <html> for potential CSS-level theming
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme]) // only re-run when theme value changes

  // Toggle between 'dark' and 'light' — used by the ThemeToggle button
  function toggleTheme() {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  }

  return (
    // Provide both the current theme string and the toggle function to all children
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * useTheme — convenience hook.
 * Returns { theme, toggleTheme, isDark, isLight }
 */
export function useTheme() {
  // Read the nearest ThemeContext value
  const ctx = useContext(ThemeContext)
  return {
    ...ctx,                          // spread theme + toggleTheme
    isDark:  ctx.theme === 'dark',   // boolean shorthand for dark mode checks
    isLight: ctx.theme === 'light',  // boolean shorthand for light mode checks
  }
}
