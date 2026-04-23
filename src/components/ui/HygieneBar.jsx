/* ─────────────────────────────────────────────────────────────
   components/ui/HygieneBar.jsx
   A horizontal progress bar that visualises a hygiene score
   from 0 to 5. Colour changes based on the score range:
     ≥ 4.5  → green  (excellent)
     ≥ 3.5  → yellow (acceptable)
     < 3.5  → red    (poor)

   Props:
     score  number    — hygiene score between 0 and 5
     dark   boolean   — if true, uses a dark track (for dark cards)
───────────────────────────────────────────────────────────── */

/**
 * HygieneBar — a thin coloured progress bar with a numeric label.
 */
export default function HygieneBar({ score, dark = false }) {
  // Convert the 0–5 score to a 0–100 percentage for the CSS width
  const pct = (score / 5) * 100

  // Pick the fill colour based on score thresholds
  const color =
    score >= 4.5 ? 'bg-green-500' :   // excellent — green
    score >= 3.5 ? 'bg-yellow-400' :  // acceptable — yellow
                   'bg-red-400'        // poor — red

  // Track (background) colour differs for dark vs light card backgrounds
  const track = dark ? 'bg-white/10' : 'bg-gray-100'

  return (
    // Flex row: bar on the left, numeric score on the right
    <div className="flex items-center gap-1.5">
      {/* Progress track — full width, clipped so the fill stays inside */}
      <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${track}`}>
        {/* Filled portion — width is driven by the percentage */}
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {/* Numeric score label — fixed width keeps the bar from shifting */}
      <span className={`text-xs font-semibold w-5 text-right ${dark ? 'text-white/50' : 'text-gray-600'}`}>
        {score}
      </span>
    </div>
  )
}
