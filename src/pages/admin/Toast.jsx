/* ─────────────────────────────────────────────────────────────
   pages/admin/Toast.jsx
   A fixed bottom-right notification toast.
   Shown briefly after CRUD actions (add, update, delete) or
   when a cleaner is dispatched. Disappears after 3 seconds
   (timer managed by the parent AdminPanel).

   Props:
     msg  string  — message to display; empty string = hidden
                    Messages starting with '⚠️' render as error style
───────────────────────────────────────────────────────────── */

/**
 * Toast — renders a success (green) or error (red) notification
 * fixed to the bottom-right corner of the screen.
 */
export default function Toast({ msg }) {
  /* Don't render anything when there's no message */
  if (!msg) return null

  const isErr = msg.startsWith('⚠️')

  return (
    <div
      className="fixed bottom-6 right-6 z-50 max-w-xs rounded-2xl px-4 py-3 shadow-2xl"
      style={{
        background: isErr ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)',
        border: `1px solid ${isErr ? 'rgba(248,113,113,0.4)' : 'rgba(74,222,128,0.4)'}`,
        backdropFilter: 'blur(20px)',
      }}
    >
      <p className={`font-bold text-sm ${isErr ? 'text-red-400' : 'text-green-400'}`}>
        {msg}
      </p>
    </div>
  )
}
