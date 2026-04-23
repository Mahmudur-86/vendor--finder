/* ─────────────────────────────────────────────────────────────
   components/VendorCard.jsx
   Compact sidebar card for each vendor. Theme-aware — adapts
   text, background, and border colours for dark and light mode.
───────────────────────────────────────────────────────────── */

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
import { TYPE_COLORS, TYPE_EMOJI, HAND_WASH_CONFIG } from '../data/vendors'
// WASTE_CONFIG maps waste level key to { icon, label, bg, border, dot, color }
import { WASTE_CONFIG } from '../data/wasteWorkers'

// VendorCard receives the vendor object, selection state, click handler, and waste level
export default function VendorCard({ vendor, selected, onClick, wasteLevel }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t  = getTheme(isDark)
  // Look up the hand-wash config for this vendor's handWash value
  const hw  = HAND_WASH_CONFIG[vendor.handWash]
  // Look up the waste config only if a waste level is provided
  const wst = wasteLevel ? WASTE_CONFIG[wasteLevel] : null

  return (
    // Clicking the card selects this vendor (map flies to it, detail panel opens)
    <div
      onClick={() => onClick(vendor)}
      className="cursor-pointer rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5"
      // Selected card gets an orange tint; unselected uses the standard card background
      style={selected
        ? { background: 'linear-gradient(135deg,rgba(249,115,22,0.2),rgba(234,88,12,0.1))', border: '1px solid rgba(249,115,22,0.5)', boxShadow: '0 8px 24px rgba(249,115,22,0.2)', backdropFilter: 'blur(16px)' }
        : { background: t.cardBg, border: `1px solid ${t.cardBorder}`, backdropFilter: 'blur(16px)' }}>

      {/* ── Top row: icon, name, area, type badge, rating ── */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          {/* Food-type emoji icon in a rounded box */}
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}` }}>
            {TYPE_EMOJI[vendor.type]}
          </div>
          <div>
            {/* Vendor display name */}
            <p className="font-semibold text-sm leading-tight" style={{ color: t.textPrimary }}>{vendor.name}</p>
            {/* Location area */}
            <p className="text-xs mt-0.5" style={{ color: t.textMuted }}>📍 {vendor.area}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          {/* Food type badge — colour class comes from TYPE_COLORS map */}
          <span className={`text-xs px-2 py-0.5 rounded-lg border font-medium flex-shrink-0 ${TYPE_COLORS[vendor.type]}`}>
            {vendor.type}
          </span>
          {/* Star rating */}
          <span className="text-xs font-bold text-yellow-500">⭐ {vendor.rating}</span>
        </div>
      </div>

      {/* ── Status + hand-wash + waste badges ── */}
      <div className="flex flex-col gap-1.5 mb-3">
        {/* Open/closed pill with pulsing dot */}
        <StatusBadge active={vendor.active} size="sm" />
        {/* Hand-wash hygiene badge — colour and icon from HAND_WASH_CONFIG */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${hw.bg} ${hw.color}`}>
          <span>{hw.icon}</span><span>{hw.label}</span>
        </div>
        {/* Waste level badge — only shown when waste is not clean */}
        {wst && wasteLevel !== 'clean' && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium"
            style={{ background: wst.bg, border: `1px solid ${wst.border}`, color: wst.dot }}>
            <span>{wst.icon}</span><span>Waste: {wst.label}</span>
          </div>
        )}
      </div>

      {/* ── Bottom stats: hygiene bar + price ── */}
      <div className="grid grid-cols-2 gap-2 pt-3" style={{ borderTop: `1px solid ${t.boxBorder}` }}>
        <div>
          {/* Hygiene section label */}
          <p className="text-xs mb-1" style={{ color: t.textFaint }}>Hygiene</p>
          {/* Coloured progress bar — dark prop adjusts track colour for dark cards */}
          <HygieneBar score={vendor.hygiene} dark={isDark} />
        </div>
        <div>
          {/* Price section label */}
          <p className="text-xs" style={{ color: t.textFaint }}>Price</p>
          {/* Price range string e.g. "৳20–40" */}
          <p className="text-xs font-semibold" style={{ color: t.textMuted }}>{vendor.price}</p>
        </div>
      </div>
    </div>
  )
}
