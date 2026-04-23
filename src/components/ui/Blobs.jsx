/* ─────────────────────────────────────────────────────────────
   components/ui/Blobs.jsx
   Ambient decorative background blobs rendered as fixed,
   pointer-events-none elements so they never block interaction.
   Used on the main app layout and the AdminLogin page.
───────────────────────────────────────────────────────────── */

/**
 * AppBlobs — three radial-gradient glows (orange, purple, cyan)
 * that sit behind the main app content.
 */
export function AppBlobs() {
  return (
    // Fixed container covers the entire viewport
    // overflow-hidden prevents blobs from causing horizontal scroll
    // pointer-events-none ensures clicks pass through to content below
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Top-left orange glow — positioned off-screen to create a soft edge */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #f97316, transparent 70%)' }}
      />
      {/* Mid-right purple glow — adds visual interest to the right side */}
      <div
        className="absolute top-1/3 -right-24 w-80 h-80 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }}
      />
      {/* Bottom-centre cyan glow — balances the composition */}
      <div
        className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
      />
    </div>
  )
}
