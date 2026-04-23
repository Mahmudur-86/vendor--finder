/* ─────────────────────────────────────────────────────────────
   pages/admin/WasteTab.jsx
   Waste management tab — theme-aware for dark/light mode.
───────────────────────────────────────────────────────────── */

import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { getTheme } from '../../constants/theme'
import { TYPE_EMOJI } from '../../data/vendors'
import { WASTE_CONFIG } from '../../data/wasteWorkers'

const SEVERITY = { critical:0, dirty:1, moderate:2, clean:3 }

export default function WasteTab({ vendors, wasteStatus, onDispatch, onWasteUpdate }) {
  const { isDark } = useTheme()
  const t = getTheme(isDark)
  const box = { background: t.boxBg, border: `1px solid ${t.boxBorder}` }

  const [filterLevel, setFilterLevel] = useState('All')
  const levels = ['All','critical','dirty','moderate','clean']

  const counts = levels.slice(1).reduce((a,l) => { a[l]=vendors.filter(v=>wasteStatus[v.id]===l).length; return a }, {})

  const list = vendors
    .filter(v => filterLevel==='All' || wasteStatus[v.id]===filterLevel)
    .sort((a,b) => SEVERITY[wasteStatus[a.id]] - SEVERITY[wasteStatus[b.id]])

  const inactivePill = { background: t.boxBg, color: t.textMuted, border: `1px solid ${t.boxBorder}` }

  return (
    <div className="flex flex-col gap-4">
      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {levels.map(l => {
          const cfg = l==='All' ? null : WASTE_CONFIG[l]
          const active = filterLevel===l
          return (
            <button key={l} onClick={() => setFilterLevel(l)}
              className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
              style={active
                ? { background: l==='All' ? 'linear-gradient(135deg,#f97316,#ea580c)' : cfg.bg, color: l==='All' ? '#fff' : cfg.color, border: `1px solid ${l==='All' ? 'transparent' : cfg.border}` }
                : inactivePill}>
              {l==='All' ? `🗺️ All (${vendors.length})` : `${cfg.icon} ${cfg.label} (${counts[l]??0})`}
            </button>
          )
        })}
      </div>

      {/* Vendor rows */}
      <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-1">
        {list.map(v => {
          const level = wasteStatus[v.id] || 'clean'
          const cfg   = WASTE_CONFIG[level]
          return (
            <div key={v.id} className="flex items-center justify-between gap-3 p-3 rounded-xl" style={box}>
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: cfg.dot, boxShadow: `0 0 6px ${cfg.dot}` }} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: t.textPrimary }}>
                    {TYPE_EMOJI[v.type]} {v.name}
                  </p>
                  <p className="text-xs truncate" style={{ color: t.textMuted }}>📍 {v.area}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <select value={level} onChange={e => onWasteUpdate(v.id, e.target.value)}
                  className="text-xs rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                  style={{ background: cfg.bg, color: cfg.dot, border: `1px solid ${cfg.border}` }}>
                  {['clean','moderate','dirty','critical'].map(l => (
                    <option key={l} value={l}>{WASTE_CONFIG[l].icon} {WASTE_CONFIG[l].label}</option>
                  ))}
                </select>
                {level !== 'clean'
                  ? <button onClick={() => onDispatch(v)}
                      className="text-xs px-2.5 py-1 rounded-lg font-semibold text-white transition hover:opacity-90"
                      style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
                      Call 🧹
                    </button>
                  : <span className="text-xs font-medium text-green-500">✓ Clean</span>
                }
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
