/* ─────────────────────────────────────────────────────────────
   pages/admin/DispatchModal.jsx
   Dispatch cleaner modal — always dark (rendered over dark overlay).
───────────────────────────────────────────────────────────── */

import { useState } from 'react'
import { WASTE_CONFIG } from '../../data/wasteWorkers'
import CrudModal from '../../components/admin/CrudModal'

export default function DispatchModal({ vendor, wasteLevel, workers, onDispatch, onClose }) {
  const [selected, setSelected] = useState(null)
  const [note,     setNote]     = useState('')

  const cfg       = WASTE_CONFIG[wasteLevel]
  const available = workers.filter(w => w.available)

  return (
    <CrudModal title="Dispatch Cleaner" subtitle={`📍 ${vendor.area} — ${vendor.name}`} onClose={onClose}>
      <div className="flex flex-col gap-4">

        {/* Waste level indicator */}
        <div className="rounded-xl p-3 flex items-center gap-3"
          style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
          <span className="text-2xl">{cfg.icon}</span>
          <div>
            <p className={`text-sm font-bold ${cfg.color}`}>Waste Level: {cfg.label}</p>
            <p className="text-xs text-white/50">Cleanup required at this location</p>
          </div>
        </div>

        <p className="text-xs font-semibold text-white/50 uppercase tracking-widest">Select Cleaner</p>

        {/* Worker list */}
        <div className="flex flex-col gap-2 max-h-44 overflow-y-auto pr-1">
          {available.length === 0 && <p className="text-xs text-white/40 text-center py-4">No cleaners available</p>}
          {available.map(w => (
            <button key={w.id} onClick={() => setSelected(w)}
              className="flex items-center justify-between p-3 rounded-xl text-left transition-all"
              style={selected?.id===w.id
                ? { background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.5)' }
                : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.1)' }}>🧹</div>
                <div>
                  <p className="text-sm font-semibold text-white">{w.name}</p>
                  <p className="text-xs text-white/50">{w.area}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-yellow-400 font-semibold">⭐ {w.rating}</p>
                <p className="text-xs text-white/40">{w.phone}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Note */}
        <textarea value={note} onChange={e=>setNote(e.target.value)}
          placeholder="Note for cleaner (optional)…" rows={2}
          className="w-full px-3 py-2 rounded-xl text-xs text-white/80 placeholder-white/30 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }} />

        {/* Buttons */}
        <div className="flex gap-2">
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/60 hover:text-white transition"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
            Cancel
          </button>
          <button onClick={() => selected && onDispatch(vendor, selected, note)} disabled={!selected}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition"
            style={selected
              ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 14px rgba(249,115,22,0.4)' }
              : { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)', cursor: 'not-allowed' }}>
            🚀 Dispatch Now
          </button>
        </div>
      </div>
    </CrudModal>
  )
}
