/* ─────────────────────────────────────────────────────────────
   pages/admin/AdminPanel.jsx
   Admin dashboard container — theme-aware for dark/light mode.
───────────────────────────────────────────────────────────── */

import { useState } from 'react'
import { VENDORS }       from '../../data/vendors'
import { WASTE_WORKERS } from '../../data/wasteWorkers'
import { useTheme }      from '../../context/ThemeContext'
import { getTheme }      from '../../constants/theme'

import Dashboard     from './Dashboard'
import WasteTab      from './WasteTab'
import DispatchModal from './DispatchModal'
import Toast         from './Toast'
import VendorsCrud   from '../../components/admin/VendorsCrud'
import WorkersCrud   from '../../components/admin/WorkersCrud'

const TABS = [
  { key: 'dashboard', label: '📊 Dashboard' },
  { key: 'waste',     label: '🗑️ Waste'     },
  { key: 'vendors',   label: '🛒 Vendors'   },
  { key: 'workers',   label: '🧹 Workers'   },
]

export default function AdminPanel({ wasteStatus, onWasteUpdate, adminUser }) {
  const { isDark } = useTheme()
  const t = getTheme(isDark)

  const [tab,            setTab]            = useState('dashboard')
  const [vendors,        setVendors]        = useState(VENDORS)
  const [workers,        setWorkers]        = useState(WASTE_WORKERS)
  const [dispatchTarget, setDispatchTarget] = useState(null)
  const [dispatches,     setDispatches]     = useState([])
  const [toast,          setToast]          = useState('')

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000) }

  function addVendor(data)       { const id = Math.max(...vendors.map(v=>v.id),0)+1; setVendors(p=>[...p,{...data,id}]); onWasteUpdate(id,'clean') }
  function updateVendor(id,data) { setVendors(p=>p.map(v=>v.id===id?{...data,id}:v)) }
  function deleteVendor(id)      { setVendors(p=>p.filter(v=>v.id!==id)) }
  function addWorker(data)       { const id='w'+(workers.length+1+Date.now()); setWorkers(p=>[...p,{...data,id}]) }
  function updateWorker(id,data) { setWorkers(p=>p.map(w=>w.id===id?{...data,id}:w)) }
  function deleteWorker(id)      { setWorkers(p=>p.filter(w=>w.id!==id)) }

  function handleDispatch(vendor, worker, note) {
    setDispatches(p=>[...p,{vendor,worker,note,time:new Date().toLocaleTimeString()}])
    onWasteUpdate(vendor.id,'clean')
    setDispatchTarget(null)
    showToast(`✅ ${worker.name} dispatched to ${vendor.area}`)
  }

  const card    = { background: t.cardBg, border: `1px solid ${t.cardBorder}`, backdropFilter: 'blur(20px)' }
  const tabBar  = { background: isDark ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.06)' }
  const divider = { borderBottom: `1px solid ${t.boxBorder}` }

  return (
    <>
      <div className="rounded-2xl p-5 shadow-2xl transition-all duration-300" style={card}>

        {/* Admin identity bar */}
        <div className="flex items-center gap-3 mb-5 pb-4" style={divider}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 14px rgba(249,115,22,0.35)' }}>
            {adminUser.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm" style={{ color: t.textPrimary }}>{adminUser.name}</p>
            <p className="text-xs" style={{ color: t.textMuted }}>{adminUser.role} · {adminUser.zone}</p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full font-semibold text-orange-500 flex-shrink-0"
            style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.3)' }}>
            Full Access
          </span>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 p-1 rounded-xl mb-5" style={tabBar}>
          {TABS.map(tb => (
            <button key={tb.key} onClick={() => setTab(tb.key)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap"
              style={tab === tb.key
                ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff', boxShadow: '0 2px 10px rgba(249,115,22,0.35)' }
                : { color: t.textMuted }}>
              {tb.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'dashboard' && <Dashboard vendors={vendors} workers={workers} wasteStatus={wasteStatus} dispatches={dispatches} />}
        {tab === 'waste'     && <WasteTab  vendors={vendors} workers={workers} wasteStatus={wasteStatus} onDispatch={setDispatchTarget} onWasteUpdate={onWasteUpdate} />}
        {tab === 'vendors'   && <VendorsCrud vendors={vendors} onAdd={addVendor} onUpdate={updateVendor} onDelete={deleteVendor} onToast={showToast} />}
        {tab === 'workers'   && <WorkersCrud workers={workers} onAdd={addWorker} onUpdate={updateWorker} onDelete={deleteWorker} onToast={showToast} />}
      </div>

      {dispatchTarget && (
        <DispatchModal vendor={dispatchTarget} wasteLevel={wasteStatus[dispatchTarget.id]||'moderate'}
          workers={workers} onDispatch={handleDispatch} onClose={() => setDispatchTarget(null)} />
      )}
      <Toast msg={toast} />
    </>
  )
}
