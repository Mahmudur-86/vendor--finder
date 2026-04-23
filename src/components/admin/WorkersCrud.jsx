/* ─────────────────────────────────────────────────────────────
   components/admin/WorkersCrud.jsx
   Full CRUD panel for waste workers — theme-aware for dark/light mode.
───────────────────────────────────────────────────────────── */

// useState manages modal visibility, form data, edit ID, and delete confirmation
import { useState } from 'react'
// useTheme provides the isDark boolean from ThemeContext
import { useTheme } from '../../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme } from '../../constants/theme'
// CrudModal is the reusable modal shell with header and scrollable body
import CrudModal from './CrudModal'
// Field, Input, Select, SaveBtn are the reusable themed form primitives
import { Field, Input, Select, SaveBtn } from './FormField'

// BLANK is the default empty form state used when adding a new worker
const BLANK = { name: '', phone: '', area: '', available: true, rating: 4.5 }

// WorkerForm renders all fields for add/edit operations
// data is the current form state object
// onChange is called with the updated form object on every field change
function WorkerForm({ data, onChange }) {
  // Helper to update a single field in the form object
  const set = (k, v) => onChange({ ...data, [k]: v })
  return (
    // Vertical stack of form fields
    <div className="flex flex-col gap-4">
      {/* Worker full name */}
      <Field label="Full Name"><Input value={data.name} onChange={e=>set('name',e.target.value)} placeholder="e.g. Anowar Mia" /></Field>
      {/* Contact phone number */}
      <Field label="Phone Number"><Input value={data.phone} onChange={e=>set('phone',e.target.value)} placeholder="01711-XXXXXX" /></Field>
      {/* Coverage area — the zone this worker is responsible for */}
      <Field label="Coverage Area"><Input value={data.area} onChange={e=>set('area',e.target.value)} placeholder="e.g. Dhanmondi / Azimpur" /></Field>
      {/* Availability and rating — side by side */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Availability">
          {/* Boolean stored as string in the select, converted back on change */}
          <Select value={data.available} onChange={e=>set('available',e.target.value==='true')}>
            <option value="true">🟢 Available</option>
            <option value="false">⚫ Off-duty</option>
          </Select>
        </Field>
        <Field label="Rating (0–5)">
          {/* Numeric input with 0.1 step for decimal ratings */}
          <Input type="number" value={data.rating} min="0" max="5" step="0.1" onChange={e=>set('rating',parseFloat(e.target.value))} />
        </Field>
      </div>
    </div>
  )
}

// WorkersCrud is the main exported component — renders stats, worker list, and modals
// workers — current worker array from AdminPanel state
// onAdd, onUpdate, onDelete — callbacks that mutate the worker array in AdminPanel
// onToast — callback to show a brief notification message
export default function WorkersCrud({ workers, onAdd, onUpdate, onDelete, onToast }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  // Pre-built style object for inner list rows and stat boxes
  const box = { background: t.boxBg, border: `1px solid ${t.boxBorder}` }

  // modal — which modal is open: null | 'add' | 'edit'
  const [modal,      setModal]      = useState(null)
  // form — current form field values for add/edit
  const [form,       setForm]       = useState(BLANK)
  // editId — the ID of the worker being edited (null when adding)
  const [editId,     setEditId]     = useState(null)
  // confirmDel — the worker object pending deletion (null when not confirming)
  const [confirmDel, setConfirmDel] = useState(null)

  // Reset the form to blank and open the add modal
  function openAdd()   { setForm({ ...BLANK }); setModal('add') }
  // Populate the form with the worker's current data and open the edit modal
  function openEdit(w) { setForm({ ...w }); setEditId(w.id); setModal('edit') }

  // Validate required fields, call onAdd, close modal, and show a toast
  function handleSaveAdd()  { if(!form.name.trim()||!form.phone.trim()) return onToast('⚠️ Name and phone are required'); onAdd(form); setModal(null); onToast(`✅ ${form.name} added`) }
  // Validate required fields, call onUpdate, close modal, and show a toast
  function handleSaveEdit() { if(!form.name.trim()) return onToast('⚠️ Name is required'); onUpdate(editId,form); setModal(null); onToast(`✅ ${form.name} updated`) }
  // Call onDelete, clear the confirmation state, and show a toast
  function handleDelete(id,name) { onDelete(id); setConfirmDel(null); onToast(`🗑️ ${name} removed`) }

  // Count available workers for the stats row
  const avail = workers.filter(w => w.available).length

  return (
    <>
      {/* ── Stats row: total, available, off-duty ── */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {/* Map each stat to a centred box */}
        {[
          { label: 'Total',     value: workers.length,        color: t.textPrimary }, // all workers
          { label: 'Available', value: avail,                 color: '#22c55e'     }, // on-duty workers
          { label: 'Off-duty',  value: workers.length - avail, color: '#94a3b8'   }, // unavailable workers
        ].map(s => (
          <div key={s.label} className="rounded-xl p-3 text-center" style={box}>
            {/* Stat value — coloured by status */}
            <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
            {/* Stat label */}
            <p className="text-xs" style={{ color: t.textMuted }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Add cleaner button ── */}
      <button onClick={openAdd}
        className="w-full py-2.5 rounded-xl text-sm font-bold text-white mb-3 transition hover:opacity-90"
        style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
        + Add Cleaner
      </button>

      {/* ── Scrollable worker list ── */}
      <div className="flex flex-col gap-2 max-h-[480px] overflow-y-auto pr-1">
        {/* Render one row per worker */}
        {workers.map(w => (
          // Worker row — avatar, name, area, phone, rating, edit/delete buttons
          <div key={w.id} className="flex items-center justify-between gap-3 p-3 rounded-xl" style={box}>
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Avatar with availability dot indicator */}
              <div className="relative flex-shrink-0">
                {/* Broom emoji avatar */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                  style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}` }}>🧹</div>
                {/* Green dot = available, grey dot = off-duty */}
                <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 ${w.available?'bg-green-400':'bg-gray-400'}`}
                  style={{ borderColor: isDark ? '#14111f' : '#ffffff' }} />
              </div>
              <div className="min-w-0">
                {/* Worker name */}
                <p className="text-sm font-semibold" style={{ color: t.textPrimary }}>{w.name}</p>
                {/* Coverage area */}
                <p className="text-xs truncate" style={{ color: t.textMuted }}>{w.area}</p>
                {/* Phone number */}
                <p className="text-xs" style={{ color: t.textFaint }}>{w.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Star rating */}
              <span className="text-xs text-yellow-500 font-semibold">⭐ {w.rating}</span>
              {/* Edit button — opens the edit modal pre-filled with this worker's data */}
              <button onClick={()=>openEdit(w)}
                className="text-xs px-2.5 py-1 rounded-lg font-semibold transition"
                style={{ background: 'rgba(99,102,241,0.15)', color: '#6366f1', border: '1px solid rgba(99,102,241,0.3)' }}>
                ✏️
              </button>
              {/* Delete button — sets confirmDel to trigger the confirmation modal */}
              <button onClick={()=>setConfirmDel(w)}
                className="text-xs px-2.5 py-1 rounded-lg font-semibold transition"
                style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Add modal ── */}
      {modal==='add' && (
        <CrudModal title="Add Cleaner" onClose={()=>setModal(null)}>
          {/* Render the worker form with blank initial data */}
          <WorkerForm data={form} onChange={setForm} />
          {/* Save button calls handleSaveAdd on click */}
          <SaveBtn onClick={handleSaveAdd} label="➕ Add Cleaner" />
        </CrudModal>
      )}

      {/* ── Edit modal ── */}
      {modal==='edit' && (
        <CrudModal title="Edit Cleaner" subtitle={`Editing: ${form.name}`} onClose={()=>setModal(null)}>
          {/* Render the worker form pre-filled with the selected worker's data */}
          <WorkerForm data={form} onChange={setForm} />
          {/* Save button calls handleSaveEdit on click */}
          <SaveBtn onClick={handleSaveEdit} label="💾 Save Changes" />
        </CrudModal>
      )}

      {/* ── Delete confirmation modal ── */}
      {confirmDel && (
        <CrudModal title="Confirm Delete" onClose={()=>setConfirmDel(null)}>
          <div className="flex flex-col items-center gap-4 py-4">
            {/* Large broom icon for visual emphasis */}
            <span className="text-5xl">🧹</span>
            {/* Confirmation message with the worker name highlighted */}
            <p className="text-center" style={{ color: t.textPrimary }}>
              Remove <span className="font-bold text-orange-500">{confirmDel.name}</span>?
            </p>
            {/* Cancel / confirm buttons */}
            <div className="flex gap-3 w-full">
              {/* Cancel — closes the modal without deleting */}
              <button onClick={()=>setConfirmDel(null)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition"
                style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}`, color: t.textMuted }}>
                Cancel
              </button>
              {/* Confirm delete — calls handleDelete with the worker's ID and name */}
              <button onClick={()=>handleDelete(confirmDel.id,confirmDel.name)}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ background: '#ef4444' }}>
                Yes, Delete
              </button>
            </div>
          </div>
        </CrudModal>
      )}
    </>
  )
}
