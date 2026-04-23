/* ─────────────────────────────────────────────────────────────
   components/ui/ThemeToggle.jsx
   Dark / light mode toggle button.
   Layout uses Tailwind classes; only the dynamic colour values
   that depend on isDark at runtime stay as inline style.
───────────────────────────────────────────────────────────── */

// useTheme provides toggleTheme (the toggle function) and isDark (current mode)
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
  // Destructure the toggle function and the current mode boolean
  const { toggleTheme, isDark } = useTheme()

  return (
    // Clicking the button calls toggleTheme to flip between dark and light
    <button
      onClick={toggleTheme}
      // Tooltip tells the user what mode they will switch to
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold
        transition-all duration-200 select-none border"
      // Inline style handles the dynamic colours that change with isDark
      style={isDark
        // Dark mode: semi-transparent white surface
        ? { background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)' }
        // Light mode: semi-transparent black surface
        : { background: 'rgba(0,0,0,0.06)',       borderColor: 'rgba(0,0,0,0.15)',       color: 'rgba(0,0,0,0.65)' }
      }
    >
      {/* Sun emoji in dark mode (switch to light), moon emoji in light mode (switch to dark) */}
      <span className="text-base leading-none">{isDark ? '☀️' : '🌙'}</span>
      {/* Label text — hidden on small screens to save space */}
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
