/* ─────────────────────────────────────────────────────────────
   pages/admin/Dashboard.jsx
   Summary stats tab — theme-aware for dark/light mode.
───────────────────────────────────────────────────────────── */

import { useTheme } from '../../context/ThemeContext'
import { getTheme } from '../../constants/theme'

export default function Dashboard({ vendors, workers, wasteStatus, dispatches }) {
  const { isDark } = useTheme()
  const t = getTheme(isDark)
  const box = { background: t.boxBg, border: `1px solid ${t.boxBorder}` }

  const counts = Object.values(wasteStatus).reduce((a, l) => { a[l]=(a[l]||0)+1; return a }, {})
  const openVendors  = vendors.filter(v => v.active).length
  const availWorkers = workers.filter(w => w.available).length

  const stats = [
    { label: 'Total Vendors',    value: vendors.length,       icon: '🛒', color: 'text-orange-500' },
    { label: 'Open Now',         value: openVendors,          icon: '🟢', color: 'text-green-500'  },
    { label: 'Critical Waste',   value: counts.critical || 0, icon: '🚨', color: 'text-red-500'    },
    { label: 'Dirty Spots',      value: counts.dirty    || 0, icon: '🗑️', color: 'text-orange-500' },
    { label: 'Cleaners On-duty', value: availWorkers,         icon: '🧹', color: 'text-sky-500'    },
    { label: 'Dispatched Today', value: dispatches.length,    icon: '✅', color: 'text-green-500'  },
  ]

  const wasteColors = { critical:'#ef4444', dirty:'#f97316', moderate:'#eab308', clean:'#22c55e' }

  return (
    <div className="flex flex-col gap-4">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map(s => (
          <div key={s.label} className="rounded-2xl p-4 flex flex-col gap-1" style={box}>
            <span className="text-2xl">{s.icon}</span>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs" style={{ color: t.textMuted }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Waste overview bar */}
      <div className="rounded-2xl p-4" style={box}>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: t.textMuted }}>
          Waste Overview
        </p>
        <div className="flex h-3 rounded-full overflow-hidden mb-3">
          {['critical','dirty','moderate','clean'].map(level => (
            <div key={level} style={{ width: `${((counts[level]||0)/Math.max(vendors.length,1))*100}%`, background: wasteColors[level] }} />
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {Object.entries(wasteColors).map(([level, color]) => (
            <span key={level} className="flex items-center gap-1.5 text-xs" style={{ color: t.textMuted }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: color }} />
              {level} ({counts[level]||0})
            </span>
          ))}
        </div>
      </div>

      {/* Recent dispatches */}
      {dispatches.length > 0 && (
        <div className="rounded-2xl p-4" style={box}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: t.textMuted }}>
            Recent Dispatches
          </p>
          <div className="flex flex-col gap-2">
            {[...dispatches].reverse().slice(0,5).map((d,i) => (
              <div key={i} className="flex items-center gap-2 text-xs p-2 rounded-lg"
                style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(74,222,128,0.2)' }}>
                <span className="text-green-500">✅</span>
                <span className="flex-1" style={{ color: t.textMuted }}>
                  <span className="font-semibold" style={{ color: t.textPrimary }}>{d.worker.name}</span>
                  {' → '}{d.vendor.area}
                  {d.note && <span className="ml-1 italic" style={{ color: t.textFaint }}>"{d.note}"</span>}
                </span>
                <span className="flex-shrink-0" style={{ color: t.textFaint }}>{d.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
