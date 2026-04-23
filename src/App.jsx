/* ─────────────────────────────────────────────────────────────
   App.jsx
   Root component — top-level router and global state holder.
   Owns view, adminUser, search, and wasteStatus state.
   Also reads the current theme and applies dark/light tokens
   to the shell background and tab bar.

   View values:
     'map'    → MapPage    (vendor map + filters + detail)
     'login'  → AdminLogin (full-screen login form)
     'admin'  → AdminPanel (dashboard, waste, CRUD tabs)
───────────────────────────────────────────────────────────── */

// useState manages all top-level state (view, admin user, search, waste levels)
import { useState } from 'react'

// Theme context — provides isDark and toggleTheme
import { useTheme } from './context/ThemeContext'

// Design tokens — getTheme returns the right set for current mode
// orangeGradient is the shared orange CSS gradient string
import { getTheme, orangeGradient } from './constants/theme'

// Global waste-level seed data — initial status for every vendor location
import { INITIAL_WASTE_STATUS } from './data/wasteWorkers'

// Page-level components — each represents a full view
import MapPage    from './pages/map/MapPage'       // main vendor map view
import AdminLogin from './pages/admin/AdminLogin'  // full-screen login form
import AdminPanel from './pages/admin/AdminPanel'  // admin dashboard + CRUD

// Shared UI components used in the app shell
import { AppBlobs }   from './components/ui/Blobs'       // ambient background glows
import Header         from './components/Header'          // sticky search bar
import ThemeToggle    from './components/ui/ThemeToggle'  // dark/light toggle button

// Global styles — scoped animations and any app-level overrides
import './App.css'

export default function App() {
  // Read current theme mode and derive the token set
  const { isDark } = useTheme()
  const t = getTheme(isDark) // current theme tokens

  // Which page is currently visible: 'map' | 'login' | 'admin'
  const [view, setView] = useState('map')

  // Logged-in admin object — null when not authenticated
  const [adminUser, setAdminUser] = useState(null)

  // Search query — lives here so Header stays outside the page wrapper
  const [search, setSearch] = useState('')

  // Waste level for every vendor location — keyed by vendor ID
  const [wasteStatus, setWasteStatus] = useState(INITIAL_WASTE_STATUS)

  // Count critical locations for the red badge on the Admin tab
  const criticalCount = Object.values(wasteStatus).filter(s => s === 'critical').length

  // Update a single vendor's waste level without replacing the whole object
  function handleWasteUpdate(vendorId, newLevel) {
    setWasteStatus(prev => ({ ...prev, [vendorId]: newLevel }))
  }

  // Called by AdminLogin on successful credential check
  function handleAdminLogin(admin) {
    setAdminUser(admin)  // store the admin profile
    setView('admin')     // navigate to the admin panel
  }

  // Called by the Sign Out button — clears admin state and returns to map
  function handleAdminLogout() {
    setAdminUser(null)  // clear the stored admin profile
    setView('map')      // navigate back to the vendor map
  }

  /* ── Full-screen login page (no shell chrome) ── */
  // Render the login page alone — no header, no tab bar
  if (view === 'login') {
    return (
      <AdminLogin
        onLogin={handleAdminLogin}   // callback when credentials are valid
        onBack={() => setView('map')} // back link returns to the map
      />
    )
  }

  /* ── Main app shell ── */
  return (
    // Outer wrapper — sets the page background colour from theme tokens
    <div
      className="min-h-screen font-sans transition-all duration-300"
      style={{ background: t.bg }}
    >
      {/* Ambient blobs — only look good on dark bg, so skip in light mode */}
      {isDark && <AppBlobs />}

      {/* Sticky search header — always visible at the top */}
      <Header search={search} setSearch={setSearch} />

      {/* ── Tab bar + theme toggle ── */}
      {/* Constrained to max-w-6xl and centred, same as page content */}
      <div className="relative max-w-6xl mx-auto px-4 pt-4 flex items-center justify-between gap-4 flex-wrap">

        {/* Left: tab switcher + admin identity badge */}
        <div className="flex items-center gap-3 flex-wrap">

          {/* Tab pill container — holds the two navigation tabs */}
          <div
            className="flex gap-1 p-1 rounded-2xl"
            style={{ background: t.tabBarBg, border: `1px solid ${t.tabBarBorder}` }}
          >
            {/* Map tab — always accessible */}
            <button
              onClick={() => setView('map')}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              // Active tab gets the orange gradient; inactive tab uses muted text
              style={
                view === 'map'
                  ? { background: orangeGradient, color: '#fff', boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }
                  : { color: t.tabInactive }
              }
            >
              🗺️ Vendor Map
            </button>

            {/* Admin tab — navigates to panel if logged in, otherwise to login */}
            <button
              onClick={() => adminUser ? setView('admin') : setView('login')}
              className="relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              // Active tab gets the orange gradient; inactive tab uses muted text
              style={
                view === 'admin'
                  ? { background: orangeGradient, color: '#fff', boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }
                  : { color: t.tabInactive }
              }
            >
              🗑️ Waste Admin
              {/* Critical waste badge — only shown when there are critical locations */}
              {criticalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold leading-none">
                  {criticalCount}
                </span>
              )}
            </button>
          </div>

          {/* Admin identity chip + sign out — only visible on the admin view */}
          {adminUser && view === 'admin' && (
            <div className="flex items-center gap-2">
              {/* Admin avatar + name + role chip */}
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
                style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}` }}
              >
                {/* Admin emoji avatar */}
                <span className="text-lg">{adminUser.avatar}</span>
                <div>
                  {/* Admin display name */}
                  <p className="font-semibold leading-tight text-xs" style={{ color: t.textPrimary }}>
                    {adminUser.name}
                  </p>
                  {/* Admin role and zone */}
                  <p className="text-xs" style={{ color: t.textMuted }}>
                    {adminUser.role} · {adminUser.zone}
                  </p>
                </div>
              </div>
              {/* Sign out button — clears admin state and returns to map */}
              <button
                onClick={handleAdminLogout}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-red-400 transition hover:bg-red-500/10"
                style={{ border: '1px solid rgba(248,113,113,0.25)' }}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Right: dark/light mode toggle button */}
        <ThemeToggle />
      </div>

      {/* ── Page content ── */}
      {/* Same max-width and padding as the tab bar above */}
      <div className="relative max-w-6xl mx-auto px-4 py-4">
        {/* Render MapPage when the map tab is active */}
        {view === 'map' && (
          <MapPage
            search={search}                    // search query from the Header
            wasteStatus={wasteStatus}          // current waste levels for all vendors
            onWasteUpdate={handleWasteUpdate}  // callback to update a vendor's waste level
          />
        )}
        {/* Render AdminPanel only when admin tab is active AND a user is logged in */}
        {view === 'admin' && adminUser && (
          <AdminPanel
            wasteStatus={wasteStatus}          // current waste levels for all vendors
            onWasteUpdate={handleWasteUpdate}  // callback to update a vendor's waste level
            adminUser={adminUser}              // logged-in admin profile object
          />
        )}
      </div>
    </div>
  )
}
