import { useState } from 'react'
import { VENDORS, TYPE_EMOJI } from '../data/vendors'
import { WASTE_WORKERS, WASTE_CONFIG } from '../data/wasteWorkers'
import VendorsCrud from './admin/VendorsCrud'
import WorkersCrud from './admin/WorkersCrud'
import CrudModal from './admin/CrudModal'

const glass = { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(20px)' }
const box   = { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }
const TABS  = [
  { key: 'dashboard', label: '📊 Dashboard' },
  { key: 'waste',     label: '🗑️ Waste'     },
  { key: 'vendors',   label: '🛒 Vendors'   },
  { key: 'workers',   label: '🧹 Workers'   },
]

/* ── Toast ── */
function Toast({ msg }) {
  if (!msg) return null
  const isErr = msg.startsWith('⚠️')
  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-xs rounded-2xl px-4 py-3 shadow-2xl"
      style={{
        background: isErr ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)',
        border: `1px solid ${isErr ? 'rgba(248,113,113,0.4)' : 'rgba(74,222,128,0.4)'}`,
        backdropFilter: 'blur(20px)',
      }}>
      <p className={`font-bold text-sm ${isErr ? 'text-red-400' : 'text-green-400'}`}>{msg}</p>
    </div>
  )
}

/* ── Dispatch Modal ── */
function DispatchModal({ vendor, wasteLevel, workers, onDispatch, onClose }) {
  const [selected, setSelected] = useState(null)
  const [note, setNote]         = useState('')
  const cfg       = WASTE_CONFIG[wasteLevel]
  const available = workers.filter(w => w.available)

  return (
    <CrudModal title="Dispatch Cleaner" subtitle={`📍 ${vendor.area} — ${vendor.name}`} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div className="rounded-xl p-3 flex items-center gap-3"
          style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
          <span className="text-2xl">{cfg.icon}</span>
          <div>
            <p className={`text-sm font-bold ${cfg.color}`}>Waste Level: {cfg.label}</p>
            <p className="text-xs text-white/40">Cleanup required at this location</p>
          </div>
        </div>

        <p className="text-xs font-semibold text-white/40 uppercase tracking-widest">Select Cleaner</p>
        <div className="flex flex-col gap-2 max-h-44 overflow-y-auto pr-1
          [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20">
          {available.length === 0 && <p className="text-xs text-white/30 text-center py-4">No cleaners available</p>}
          {available.map(w => (
            <button key={w.id} onClick={() => setSelected(w)}
              className="flex items-center justify-between p-3 rounded-xl text-left transition-all"
              style={selected?.id === w.id
                ? { background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.5)' }
                : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)' }}>🧹</div>
                <div>
                  <p className="text-sm font-semibold text-white">{w.name}</p>
                  <p className="text-xs text-white/40">{w.area}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-yellow-400 font-semibold">⭐ {w.rating}</p>
                <p className="text-xs text-white/40">{w.phone}</p>
              </div>
            </button>
          ))}
        </div>

        <textarea value={note} onChange={e => setNote(e.target.value)}
          placeholder="Note for cleaner (optional)…" rows={2}
          className="w-full px-3 py-2 rounded-xl text-xs text-white/70 placeholder-white/25 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }} />

        <div className="flex gap-2">
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/50 hover:text-white/80 transition"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            Cancel
          </button>
          <button onClick={() => selected && onDispatch(vendor, selected, note)} disabled={!selected}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition"
            style={selected
              ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 14px rgba(249,115,22,0.4)' }
              : { background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)', cursor: 'not-allowed' }}>
            🚀 Dispatch Now
          </button>
        </div>
      </div>
    </CrudModal>
  )
}

/* ── Dashboard ── */
function Dashboard({ vendors, workers, wasteStatus, dispatches }) {
  const counts      = Object.values(wasteStatus).reduce((a, l) => { a[l] = (a[l] || 0) + 1; return a }, {})
  const openVendors = vendors.filter(v => v.active).length
  const availWorkers = workers.filter(w => w.available).length
  const stats = [
    { label: 'Total Vendors',    value: vendors.length,       icon: '🛒', color: 'text-orange-400' },
    { label: 'Open Now',         value: openVendors,          icon: '🟢', color: 'text-green-400'  },
    { label: 'Critical Waste',   value: counts.critical || 0, icon: '🚨', color: 'text-red-400'    },
    { label: 'Dirty Spots',      value: counts.dirty    || 0, icon: '🗑️', color: 'text-orange-400' },
    { label: 'Cleaners On-duty', value: availWorkers,         icon: '🧹', color: 'text-sky-400'    },
    { label: 'Dispatched Today', value: dispatches.length,    icon: '✅', color: 'text-green-400'  },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map(s => (
          <div key={s.label} className="rounded-2xl p-4 flex flex-col gap-1" style={box}>
            <span className="text-2xl">{s.icon}</span>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-white/40">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-4" style={box}>
        <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Waste Overview</p>
        <div className="flex h-3 rounded-full overflow-hidden mb-3">
          {['critical','dirty','moderate','clean'].map(l => {
            const pct = ((counts[l] || 0) / Math.max(vendors.length, 1)) * 100
            const colors = { critical:'#ef4444', dirty:'#f97316', moderate:'#eab308', clean:'#22c55e' }
            return <div key={l} style={{ width: `${pct}%`, background: colors[l] }} />
          })}
        </div>
        <div className="flex flex-wrap gap-3">
          {Object.entries({ critical:'#ef4444', dirty:'#f97316', moderate:'#eab308', clean:'#22c55e' }).map(([l, c]) => (
            <span key={l} className="flex items-center gap-1.5 text-xs text-white/50">
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: c }} />
              {l} ({counts[l] || 0})
            </span>
          ))}
        </div>
      </div>

      {dispatches.length > 0 && (
        <div className="rounded-2xl p-4" style={box}>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Recent Dispatches</p>
          <div className="flex flex-col gap-2">
            {[...dispatches].reverse().slice(0, 5).map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-xs p-2 rounded-lg"
                style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(74,222,128,0.15)' }}>
                <span className="text-green-400">✅</span>
                <span className="text-white/60 flex-1">
                  <span className="text-white font-semibold">{d.worker.name}</span> → {d.vendor.area}
                  {d.note && <span className="text-white/30 ml-1 italic">"{d.note}"</span>}
                </span>
                <span className="text-white/25 flex-shrink-0">{d.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Waste Tab ── */
function WasteTab({ vendors, workers, wasteStatus, onDispatch, onWasteUpdate }) {
  const [filterLevel, setFilterLevel] = useState('All')
  const levels = ['All','critical','dirty','moderate','clean']
  const counts = levels.slice(1).reduce((a, l) => { a[l] = vendors.filter(v => wasteStatus[v.id] === l).length; return a }, {})

  const list = vendors
    .filter(v => filterLevel === 'All' || wasteStatus[v.id] === filterLevel)
    .sort((a, b) => ({ critical:0, dirty:1, moderate:2, clean:3 }[wasteStatus[a.id]] - { critical:0, dirty:1, moderate:2, clean:3 }[wasteStatus[b.id]]))

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 overflow-x-auto pb-1
        [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20">
        {levels.map(l => {
          const cfg = l === 'All' ? null : WASTE_CONFIG[l]
          const active = filterLevel === l
          return (
            <button key={l} onClick={() => setFilterLevel(l)}
              className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
              style={active
                ? { background: l === 'All' ? 'linear-gradient(135deg,#f97316,#ea580c)' : cfg.bg, color: l === 'All' ? '#fff' : cfg.color, border: `1px solid ${l === 'All' ? 'transparent' : cfg.border}` }
                : { background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {l === 'All' ? `🗺️ All (${vendors.length})` : `${cfg.icon} ${cfg.label} (${counts[l] ?? 0})`}
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-1
        [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20">
        {list.map(v => {
          const level = wasteStatus[v.id] || 'clean'
          const cfg   = WASTE_CONFIG[level]
          return (
            <div key={v.id} className="flex items-center justify-between gap-3 p-3 rounded-xl" style={box}>
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: cfg.dot, boxShadow: `0 0 6px ${cfg.dot}` }} />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{TYPE_EMOJI[v.type]} {v.name}</p>
                  <p className="text-xs text-white/40 truncate">📍 {v.area}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <select value={level} onChange={e => onWasteUpdate(v.id, e.target.value)}
                  className="text-xs rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                  style={{ background: cfg.bg, color: cfg.dot, border: `1px solid ${cfg.border}` }}>
                  {['clean','moderate','dirty','critical'].map(l => (
                    <option key={l} value={l} style={{ background: '#1e1b2e', color: '#fff' }}>{WASTE_CONFIG[l].icon} {WASTE_CONFIG[l].label}</option>
                  ))}
                </select>
                {level !== 'clean'
                  ? <button onClick={() => onDispatch(v)}
                      className="text-xs px-2.5 py-1 rounded-lg font-semibold text-white transition hover:opacity-90"
                      style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 2px 8px rgba(249,115,22,0.3)' }}>
                      Call 🧹
                    </button>
                  : <span className="text-xs text-green-400/60 font-medium">✓ Clean</span>
                }
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Main AdminPanel ── */
export default function AdminPanel({ wasteStatus, onWasteUpdate, adminUser }) {
  const [tab, setTab]                   = useState('dashboard')
  const [vendors, setVendors]           = useState(VENDORS)
  const [workers, setWorkers]           = useState(WASTE_WORKERS)
  const [dispatchTarget, setDispatchTarget] = useState(null)
  const [dispatches, setDispatches]     = useState([])
  const [toast, setToast]               = useState('')

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  // ── Vendor CRUD ──
  function addVendor(data) {
    const id = Math.max(...vendors.map(v => v.id), 0) + 1
    setVendors(prev => [...prev, { ...data, id }])
    onWasteUpdate(id, 'clean')
  }
  function updateVendor(id, data) {
    setVendors(prev => prev.map(v => v.id === id ? { ...data, id } : v))
  }
  function deleteVendor(id) {
    setVendors(prev => prev.filter(v => v.id !== id))
  }

  // ── Worker CRUD ──
  function addWorker(data) {
    const id = 'w' + (workers.length + 1 + Date.now())
    setWorkers(prev => [...prev, { ...data, id }])
  }
  function updateWorker(id, data) {
    setWorkers(prev => prev.map(w => w.id === id ? { ...data, id } : w))
  }
  function deleteWorker(id) {
    setWorkers(prev => prev.filter(w => w.id !== id))
  }

  // ── Dispatch ──
  function handleDispatch(vendor, worker, note) {
    setDispatches(prev => [...prev, { vendor, worker, note, time: new Date().toLocaleTimeString() }])
    onWasteUpdate(vendor.id, 'clean')
    setDispatchTarget(null)
    showToast(`✅ ${worker.name} dispatched to ${vendor.area}`)
  }

  return (
    <>
      <div className="rounded-2xl p-5 shadow-2xl" style={glass}>
        {/* Admin bar */}
        <div className="flex items-center gap-3 mb-5 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }}>
            {adminUser.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white text-sm">{adminUser.name}</p>
            <p className="text-xs text-white/40">{adminUser.role} · {adminUser.zone}</p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full font-semibold text-orange-400 flex-shrink-0"
            style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)' }}>
            Full Access
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-5" style={{ background: 'rgba(0,0,0,0.25)' }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap"
              style={tab === t.key
                ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff', boxShadow: '0 2px 10px rgba(249,115,22,0.35)' }
                : { color: 'rgba(255,255,255,0.4)' }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'dashboard' && <Dashboard vendors={vendors} workers={workers} wasteStatus={wasteStatus} dispatches={dispatches} />}
        {tab === 'waste'     && <WasteTab  vendors={vendors} workers={workers} wasteStatus={wasteStatus} onDispatch={setDispatchTarget} onWasteUpdate={onWasteUpdate} />}
        {tab === 'vendors'   && <VendorsCrud vendors={vendors} onAdd={addVendor} onUpdate={updateVendor} onDelete={deleteVendor} onToast={showToast} />}
        {tab === 'workers'   && <WorkersCrud workers={workers} onAdd={addWorker} onUpdate={updateWorker} onDelete={deleteWorker} onToast={showToast} />}
      </div>

      {dispatchTarget && (
        <DispatchModal
          vendor={dispatchTarget}
          wasteLevel={wasteStatus[dispatchTarget.id] || 'moderate'}
          workers={workers}
          onDispatch={handleDispatch}
          onClose={() => setDispatchTarget(null)}
        />
      )}

      <Toast msg={toast} />
    </>
  )
}
