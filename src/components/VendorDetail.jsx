/* ─────────────────────────────────────────────────────────────
   components/VendorDetail.jsx
   Expanded detail panel — theme-aware for dark and light mode.
───────────────────────────────────────────────────────────── */

// useState manages the active tab ('vendor' | 'food')
import { useState } from 'react'
// StatusBadge shows the open/closed pill with a pulsing dot
import StatusBadge from './ui/StatusBadge'
// HygieneBar renders the coloured progress bar for the hygiene score
import HygieneBar  from './ui/HygieneBar'
// useTheme provides the isDark boolean from ThemeContext
import { useTheme }  from '../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme }  from '../constants/theme'
// TYPE_COLORS maps food type to Tailwind badge classes
// TYPE_EMOJI maps food type to its display emoji
// HAND_WASH_CONFIG maps handWash key to { icon, label, bg, color }
// SPICE_COLORS maps spice level string to Tailwind colour classes
import { TYPE_COLORS, TYPE_EMOJI, HAND_WASH_CONFIG, SPICE_COLORS } from '../data/vendors'

// VendorDetail receives the selected vendor, a close callback, and the current waste level
export default function VendorDetail({ vendor, onClose, wasteLevel }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  // Track which tab is active: 'vendor' shows info, 'food' shows dish details
  const [tab, setTab] = useState('vendor')

  // Return nothing when no vendor is selected — panel is hidden
  if (!vendor) return null

  // Look up the hand-wash config for this vendor's handWash value
  const hw = HAND_WASH_CONFIG[vendor.handWash]

  // Pre-built style objects to keep JSX readable
  const card   = { background: t.cardBg, border: `1px solid ${t.cardBorder}`, backdropFilter: 'blur(20px)' } // outer card surface
  const box    = { background: t.boxBg,  border: `1px solid ${t.boxBorder}` }                               // inner stat box surface
  const tabBar = { background: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.06)' }                           // tab pill container background

  return (
    // Outer card — full-width panel below the map
    <div className="rounded-2xl p-5 shadow-2xl transition-all duration-300" style={card}>

      {/* ── Header: icon, name, area, status badge, type badge, close button ── */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Large food-type emoji icon */}
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={box}>
            {TYPE_EMOJI[vendor.type]}
          </div>
          <div>
            {/* Vendor display name */}
            <h2 className="font-bold text-lg leading-tight" style={{ color: t.textPrimary }}>{vendor.name}</h2>
            {/* Location area */}
            <p className="text-sm mt-0.5" style={{ color: t.textMuted }}>📍 {vendor.area}</p>
            {/* Status and type badges side by side */}
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              {/* Open/closed pill */}
              <StatusBadge active={vendor.active} size="sm" />
              {/* Food type badge */}
              <span className={`text-xs px-2 py-0.5 rounded-lg border font-medium ${TYPE_COLORS[vendor.type]}`}>
                {vendor.type}
              </span>
            </div>
          </div>
        </div>
        {/* Close button — calls onClose to deselect the vendor */}
        <button onClick={onClose}
          className="w-7 h-7 rounded-full flex items-center justify-center transition text-lg leading-none flex-shrink-0"
          style={{ color: t.textMuted }}>×</button>
      </div>

      {/* ── Tab bar: Vendor Info / Food Details ── */}
      <div className="flex gap-1 mb-4 p-1 rounded-xl" style={tabBar}>
        {/* Render a tab button for each tab key + label pair */}
        {[['vendor', '👤 Vendor Info'], ['food', '🍽️ Food Details']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
            // Active tab gets orange gradient; inactive uses muted text
            style={tab === key
              ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff', boxShadow: '0 2px 10px rgba(249,115,22,0.35)' }
              : { color: t.textMuted }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Vendor Info tab ── */}
      {tab === 'vendor' && (
        <div className="flex flex-col gap-3">
          {/* Stats grid: rating, price, since */}
          <div className="grid grid-cols-3 gap-2">
            {/* Map each stat to a centred box */}
            {[{ label: 'Rating', value: `⭐ ${vendor.rating}` }, { label: 'Price', value: vendor.price }, { label: 'Since', value: vendor.since }]
              .map(({ label, value }) => (
                <div key={label} className="rounded-xl p-3 text-center" style={box}>
                  {/* Stat label */}
                  <p className="text-xs mb-1" style={{ color: t.textMuted }}>{label}</p>
                  {/* Stat value */}
                  <p className="text-sm font-bold" style={{ color: t.textPrimary }}>{value}</p>
                </div>
              ))}
          </div>

          {/* Hygiene score bar */}
          <div className="rounded-xl p-3" style={box}>
            <div className="flex items-center justify-between mb-2">
              {/* Section label */}
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: t.textMuted }}>Hygiene Score</p>
              {/* Numeric score out of 5 */}
              <span className="text-xs font-bold" style={{ color: t.textMuted }}>{vendor.hygiene} / 5</span>
            </div>
            {/* Coloured progress bar */}
            <HygieneBar score={vendor.hygiene} dark={isDark} />
          </div>

          {/* Hand-wash hygiene block */}
          {/* Background colour comes from the HAND_WASH_CONFIG entry */}
          <div className={`rounded-xl p-3 border flex items-start gap-3 ${hw.bg}`}>
            {/* Large hand-wash icon */}
            <span className="text-2xl flex-shrink-0">{hw.icon}</span>
            <div>
              {/* Hand-wash label e.g. "Washes properly" */}
              <p className={`text-sm font-bold ${hw.color}`}>{hw.label}</p>
              {/* Contextual description based on the handWash value */}
              <p className="text-xs mt-0.5" style={{ color: t.textMuted }}>
                {vendor.handWash === 'clean' ? 'Uses soap & water before serving — safe to eat!'
                  : vendor.handWash === 'gamcha' ? 'Wipes hands on gamcha/towel — hygiene risk ⚠️'
                  : 'Hand hygiene not observed — proceed with caution'}
              </p>
            </div>
          </div>

          {/* Timings and daily sales — two-column grid */}
          <div className="grid grid-cols-2 gap-2">
            {/* Map each info item to a small box */}
            {[{ icon: '🕐', label: 'Timings', val: vendor.timings }, { icon: '📦', label: 'Daily Sales', val: vendor.totalSales }]
              .map(({ icon, label, val }) => (
                <div key={label} className="rounded-xl p-3" style={box}>
                  {/* Label with icon prefix */}
                  <p className="text-xs mb-1" style={{ color: t.textMuted }}>{icon} {label}</p>
                  {/* Value */}
                  <p className="text-xs font-semibold" style={{ color: t.textPrimary }}>{val}</p>
                </div>
              ))}
          </div>

          {/* Speciality — what makes this vendor stand out */}
          <div className="rounded-xl p-3" style={box}>
            <p className="text-xs mb-1" style={{ color: t.textMuted }}>✨ Speciality</p>
            <p className="text-xs" style={{ color: t.textPrimary }}>{vendor.speciality}</p>
          </div>
        </div>
      )}

      {/* ── Food Details tab ── */}
      {tab === 'food' && (
        <div className="flex flex-col gap-3">
          {/* Dish description paragraph */}
          <div className="rounded-xl p-3" style={box}>
            <p className="text-xs mb-1.5" style={{ color: t.textMuted }}>About this dish</p>
            <p className="text-sm leading-relaxed" style={{ color: t.textPrimary }}>{vendor.food.description}</p>
          </div>

          {/* Spice level and diet badges */}
          <div className="flex gap-2 flex-wrap">
            {/* Spice level badge — colour class from SPICE_COLORS map */}
            <span className={`text-xs px-2.5 py-1 rounded-lg font-semibold ${SPICE_COLORS[vendor.food.spiceLevel]}`}>
              🌶️ {vendor.food.spiceLevel} Spice
            </span>
            {/* Vegetarian / non-veg badge */}
            <span className={`text-xs px-2.5 py-1 rounded-lg font-semibold ${vendor.food.isVeg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {vendor.food.isVeg ? '🥦 Vegetarian' : '🥚 Non-Veg'}
            </span>
          </div>

          {/* Ingredients list — each ingredient as a small pill */}
          <div className="rounded-xl p-3" style={box}>
            <p className="text-xs mb-2 font-semibold uppercase tracking-wide" style={{ color: t.textMuted }}>Ingredients</p>
            <div className="flex flex-wrap gap-1.5">
              {/* Render one pill per ingredient string */}
              {vendor.food.ingredients.map(ing => (
                <span key={ing} className="text-xs px-2 py-0.5 rounded-lg"
                  style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}`, color: t.textPrimary }}>
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Price range highlight box */}
          <div className="rounded-xl p-3 text-center"
            style={{ background: 'linear-gradient(135deg,rgba(249,115,22,0.15),rgba(234,88,12,0.1))', border: '1px solid rgba(249,115,22,0.2)' }}>
            {/* Label */}
            <p className="text-xs text-orange-500/70 mb-0.5">Price Range</p>
            {/* Large price value */}
            <p className="text-xl font-bold text-orange-500">{vendor.price}</p>
          </div>
        </div>
      )}
    </div>
  )
}
