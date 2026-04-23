/* ─────────────────────────────────────────────────────────────
   components/Filters.jsx
   Sidebar filter panel — food type, status, sort, result count.
   Tailwind classes for layout; theme tokens only for dynamic colors.
───────────────────────────────────────────────────────────── */

// ALL_TYPES is the list of food type strings (including 'All')
// TYPE_EMOJI maps each type string to its display emoji
import { ALL_TYPES, TYPE_EMOJI } from '../data/vendors'
// useTheme provides the isDark boolean from ThemeContext
import { useTheme } from '../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme } from '../constants/theme'

// Static list of status filter options
const STATUS_FILTERS = ['All', 'Open', 'Closed']

// Static list of sort options — value is used in MapPage sort logic
const SORT_OPTIONS = [
  { value: 'default', label: '⚡ Default' },  // original data order
  { value: 'rating',  label: '⭐ Rating'  },  // sort by vendor.rating descending
  { value: 'hygiene', label: '🧼 Hygiene' },  // sort by vendor.hygiene descending
  { value: 'price',   label: '💰 Price'   },  // sort by vendor.price ascending
]

// Filters receives all filter state and setters from MapPage
export default function Filters({ filter, setFilter, statusFilter, setStatusFilter, sortBy, setSortBy, total, shown }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)

  return (
    // Card container — frosted glass background, rounded corners
    <div className="rounded-2xl p-4 flex flex-col gap-4 backdrop-blur-xl transition-all duration-300"
      style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}` }}>

      {/* ── Food type pills ── */}
      <div>
        {/* Section label */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: t.textMuted }}>
          Food Type
        </p>
        {/* Horizontally scrollable row of type filter buttons */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {/* Render one pill per food type, including the 'All' option */}
          {ALL_TYPES.map(type => {
            // Determine if this pill is the currently active filter
            const active = filter === type
            return (
              <button key={type} onClick={() => setFilter(type)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs
                  font-semibold transition-all duration-200 whitespace-nowrap border
                  ${active
                    // Active: orange gradient with shadow
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white border-transparent shadow-lg shadow-orange-500/30'
                    : ''}`}
                // Inactive: use theme box colours; active overrides via className
                style={active ? {} : { background: t.boxBg, color: t.textMuted, borderColor: t.boxBorder }}>
                {/* Show a generic food emoji for 'All', otherwise the type-specific emoji */}
                <span>{type === 'All' ? '🍽️' : TYPE_EMOJI[type]}</span>
                <span>{type}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Status filter ── */}
      <div>
        {/* Section label */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: t.textMuted }}>Status</p>
        <div className="flex gap-2">
          {/* Render one button per status option */}
          {STATUS_FILTERS.map(s => {
            // Determine if this button is the currently active status filter
            const active = statusFilter === s
            // Each status has its own active colour scheme
            const activeClass =
              s === 'Open'   ? 'bg-green-500/20 text-green-600 border-green-500/40' :   // green for open
              s === 'Closed' ? 'bg-slate-500/20 text-slate-500 border-slate-400/30' :   // grey for closed
                               'bg-gradient-to-br from-orange-500 to-orange-600 text-white border-transparent' // orange for all
            return (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border
                  ${active ? activeClass : ''}`}
                // Inactive: use theme box colours; active overrides via className
                style={active ? {} : { background: t.boxBg, color: t.textMuted, borderColor: t.boxBorder }}>
                {/* Label with emoji prefix for quick visual scanning */}
                {s === 'Open' ? '🟢 Open' : s === 'Closed' ? '⚫ Closed' : '🔀 All'}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Sort dropdown ── */}
      <div>
        {/* Section label */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: t.textMuted }}>Sort By</p>
        {/* Native select — value is controlled by MapPage state */}
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none
            focus:ring-2 focus:ring-orange-500/40 cursor-pointer transition-all duration-300"
          style={{ background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }}>
          {/* Render one <option> per sort option */}
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* ── Result count ── */}
      {/* Shows how many vendors match the current filters out of the total */}
      <p className="text-xs pt-3" style={{ color: t.textFaint, borderTop: `1px solid ${t.boxBorder}` }}>
        Showing <span className="font-semibold" style={{ color: t.textMuted }}>{shown}</span> of {total} vendors
      </p>
    </div>
  )
}
