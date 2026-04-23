/* ─────────────────────────────────────────────────────────────
   components/admin/CrudModal.jsx
   Reusable modal shell — theme-aware for dark/light mode.
   Used by all admin CRUD operations (add, edit, delete, dispatch).
───────────────────────────────────────────────────────────── */

// useTheme provides the isDark boolean from ThemeContext
import { useTheme } from '../../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme } from '../../constants/theme'

// CrudModal wraps any content in a centred, blurred-backdrop modal
// title — bold heading shown in the modal header
// subtitle — optional smaller text below the title
// onClose — called when the × button is clicked
// children — the form or confirmation content rendered in the body
export default function CrudModal({ title, subtitle, onClose, children }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)

  return (
    // Full-screen backdrop — dark semi-transparent overlay with blur
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>

      {/* Modal card — max width 512px, rounded corners, theme-aware background */}
      <div className="w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
        style={{ background: isDark ? 'rgba(20,17,35,0.98)' : '#ffffff', border: `1px solid ${t.cardBorder}` }}>

        {/* ── Modal header ── */}
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: `1px solid ${t.boxBorder}`, background: t.boxBg }}>
          <div>
            {/* Modal title */}
            <h3 className="font-bold text-sm" style={{ color: t.textPrimary }}>{title}</h3>
            {/* Optional subtitle — only rendered when provided */}
            {subtitle && <p className="text-xs mt-0.5" style={{ color: t.textMuted }}>{subtitle}</p>}
          </div>
          {/* Close button — calls onClose to unmount the modal */}
          <button onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center transition text-lg"
            style={{ color: t.textMuted }}>
            ×
          </button>
        </div>

        {/* ── Scrollable body — renders whatever children are passed in ── */}
        <div className="p-5 max-h-[75vh] overflow-y-auto"
          style={{ background: isDark ? 'rgba(20,17,35,0.98)' : '#ffffff' }}>
          {children}
        </div>
      </div>
    </div>
  )
}
