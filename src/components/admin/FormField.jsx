/* ─────────────────────────────────────────────────────────────
   components/admin/FormField.jsx
   Reusable form primitives — theme-aware for dark/light mode.
   Used inside all admin CRUD modals.

   Exports: Field, Input, Select, SaveBtn, DeleteBtn
───────────────────────────────────────────────────────────── */

// useTheme provides the isDark boolean from ThemeContext
import { useTheme } from '../../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme } from '../../constants/theme'

/** Field — label + child control wrapper */
// label is the text shown above the input
// children is the Input or Select rendered below the label
export function Field({ label, children }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  return (
    // Vertical stack: label on top, control below
    <div className="flex flex-col gap-1.5">
      {/* Uppercase tracking label — visually matches the rest of the admin UI */}
      <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: t.textMuted }}>
        {label}
      </label>
      {/* Render the child input or select */}
      {children}
    </div>
  )
}

/** Input — styled text/number input */
// value and onChange are controlled component props
// placeholder is the grey hint text shown when empty
// type defaults to 'text'; pass 'number' for numeric fields
// ...rest forwards any additional HTML input attributes (min, max, step, etc.)
export function Input({ value, onChange, placeholder, type = 'text', ...rest }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  return (
    // Full-width input with rounded corners and an orange focus ring
    <input type={type} value={value} onChange={onChange} placeholder={placeholder}
      className="w-full px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition"
      style={{ background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }}
      {...rest} />
  )
}

/** Select — styled dropdown */
// value and onChange are controlled component props
// children should be <option> elements
export function Select({ value, onChange, children }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  return (
    // Full-width select with rounded corners and an orange focus ring
    <select value={value} onChange={onChange}
      className="w-full px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 cursor-pointer transition"
      style={{ background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }}>
      {children}
    </select>
  )
}

/** SaveBtn — orange gradient primary button */
// onClick is the save/submit handler
// label defaults to 'Save Changes' but can be overridden (e.g. '➕ Add Vendor')
export function SaveBtn({ onClick, label = 'Save Changes' }) {
  return (
    // Full-width orange gradient button with a warm shadow
    <button onClick={onClick}
      className="w-full py-3 rounded-xl text-sm font-bold text-white transition mt-2"
      style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }}>
      {label}
    </button>
  )
}

/** DeleteBtn — red ghost delete button */
// onClick is the delete handler
export function DeleteBtn({ onClick }) {
  return (
    // Full-width red ghost button — semi-transparent red background with red border
    <button onClick={onClick}
      className="w-full py-2.5 rounded-xl text-sm font-semibold transition"
      style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
      🗑️ Delete
    </button>
  )
}
