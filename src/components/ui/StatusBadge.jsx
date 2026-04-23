/* ─────────────────────────────────────────────────────────────
   components/ui/StatusBadge.jsx
   Displays whether a vendor is currently open or closed.
   The "gamcha" convention: vendors hang a gamcha (towel) on
   their cart when open — this badge reflects that signal.

   Props:
     active  boolean        — true = open, false = closed
     size    'sm' | 'md'   — controls padding/font size
───────────────────────────────────────────────────────────── */

/**
 * StatusBadge — a pill badge with a pulsing dot for open vendors
 * and a static dot for closed ones.
 */
export default function StatusBadge({ active, size = 'md' }) {
  // Base classes shared by both open and closed states
  const base  = 'inline-flex items-center gap-1.5 rounded-full font-semibold border'
  // Size variants — 'sm' is used in compact cards, 'md' in the detail panel
  const sizes = { sm: 'px-2 py-0.5 text-xs', md: 'px-2.5 py-1 text-xs' }

  // Colour scheme differs by open/closed state
  const style = active
    ? 'bg-green-50 text-green-700 border-green-200'   // green tint for open
    : 'bg-gray-100 text-gray-500 border-gray-200'     // grey tint for closed

  return (
    // Combine base, size, and state classes into one pill element
    <span className={`${base} ${sizes[size]} ${style}`}>
      {/* Animated pulse dot for open vendors; static dot for closed */}
      {active
        ? <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
        : <span className="w-2 h-2 rounded-full bg-gray-400 inline-block" />}
      {/* Label text — reflects the gamcha convention */}
      {active ? 'Gamcha Out — Open' : 'No Gamcha — Closed'}
    </span>
  )
}
