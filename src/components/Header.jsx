/* ─────────────────────────────────────────────────────────────
   components/Header.jsx
   Sticky top bar — brand, search, open-vendor badge.
   Theme-aware: dark/light colours via ThemeContext.
───────────────────────────────────────────────────────────── */

// VENDORS array — used to count how many vendors are currently open
import { VENDORS } from '../data/vendors'
// useTheme provides the isDark boolean from ThemeContext
import { useTheme } from '../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme } from '../constants/theme'

// Header receives the search string and its setter from App.jsx
export default function Header({ search, setSearch }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  // Count vendors whose active flag is true (gamcha is out = open)
  const openCount = VENDORS.filter(v => v.active).length

  return (
    // sticky keeps the header visible while scrolling; z-20 sits above map tiles
    <header className="sticky top-0 z-20 border-b backdrop-blur-xl transition-all duration-300"
      style={{ background: t.headerBg, borderColor: t.headerBorder }}>
      {/* Inner row — constrained width, responsive flex layout */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">

        {/* ── Brand block ── */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* App icon — orange gradient square with cart emoji */}
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-lg
            bg-gradient-to-br from-orange-500 to-orange-600">
            🛒
          </div>
          <div>
            {/* App name */}
            <h1 className="text-sm font-bold leading-tight tracking-tight" style={{ color: t.textPrimary }}>
              Street Vendor Finder
            </h1>
            {/* Subtitle — city and food types covered */}
            <p className="text-xs" style={{ color: t.textMuted }}>Dhaka · Vel Puri &amp; Fuska</p>
          </div>
        </div>

        {/* ── Search input ── */}
        {/* flex-1 makes it fill the remaining horizontal space */}
        <div className="flex-1 relative">
          {/* Search icon — absolutely positioned inside the input */}
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm select-none"
            style={{ color: t.textMuted }}>🔍</span>
          {/* Controlled text input — value and onChange wired to App state */}
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search vendor name or area…"
            className="w-full pl-9 pr-9 py-2.5 rounded-xl text-sm
              focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all duration-300"
            style={{ background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }} />
          {/* Clear button — only shown when there is text in the search box */}
          {search && (
            <button onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-lg leading-none transition"
              style={{ color: t.textMuted }}>×</button>
          )}
        </div>

        {/* ── Open-vendor badge + gamcha hint ── */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Green pill showing how many vendors are open right now */}
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
            bg-green-500/15 text-green-400 border border-green-500/30">
            {/* Pulsing dot signals live / real-time status */}
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse inline-block" />
            {openCount} open now
          </span>
          {/* Gamcha explanation — hidden on small screens to save space */}
          <span className="hidden sm:block text-xs" style={{ color: t.textFaint }}>🧣 gamcha = open</span>
        </div>
      </div>
    </header>
  )
}
