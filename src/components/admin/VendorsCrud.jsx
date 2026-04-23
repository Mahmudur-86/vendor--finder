/* ─────────────────────────────────────────────────────────────
   components/admin/VendorsCrud.jsx
   Full CRUD panel for vendors — theme-aware for dark/light mode.
───────────────────────────────────────────────────────────── */

// useState manages search text, modal visibility, form data, edit ID, and delete confirmation
import { useState } from 'react'
// useTheme provides the isDark boolean from ThemeContext
import { useTheme } from '../../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme } from '../../constants/theme'
// ALL_TYPES is the list of food type strings (excluding 'All')
// TYPE_EMOJI maps each type string to its display emoji
// HAND_WASH_CONFIG maps handWash key to { icon, label, bg, color }
import { ALL_TYPES, TYPE_EMOJI, HAND_WASH_CONFIG } from '../../data/vendors'
// CrudModal is the reusable modal shell with header and scrollable body
import CrudModal from './CrudModal'
// Field, Input, Select, SaveBtn are the reusable themed form primitives
import { Field, Input, Select, SaveBtn } from './FormField'

// BLANK is the default empty form state used when adding a new vendor
const BLANK = {
  name: '', type: 'Vel Puri', area: '', lat: 23.76, lng: 90.39,
  active: true, rating: 4.5, since: new Date().getFullYear().toString(),
  handWash: 'clean', hygiene: 4.0, totalSales: '100+/day',
  speciality: '', timings: '', price: '৳20–40',
  food: { description: '', ingredients: '', spiceLevel: 'Medium', isVeg: true },
}

/* VendorForm — renders all fields for add/edit operations */
// data is the current form state object
// onChange is called with the updated form object on every field change
function VendorForm({ data, onChange }) {
  // Helper to update a top-level field in the form object
  const set     = (k, v) => onChange({ ...data, [k]: v })
  // Helper to update a nested field inside data.food
  const setFood = (k, v) => onChange({ ...data, food: { ...data.food, [k]: v } })
  // Read current theme mode for the food section divider colour
  const { isDark } = useTheme()
  const t = getTheme(isDark)

  return (
    // Vertical stack of form fields
    <div className="flex flex-col gap-4">
      {/* Name and food type — side by side */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Name"><Input value={data.name} onChange={e=>set('name',e.target.value)} placeholder="Vendor name" /></Field>
        <Field label="Food Type">
          {/* Dropdown of all food types except 'All' */}
          <Select value={data.type} onChange={e=>set('type',e.target.value)}>
            {ALL_TYPES.filter(t2=>t2!=='All').map(t2=>(
              <option key={t2} value={t2}>{TYPE_EMOJI[t2]} {t2}</option>
            ))}
          </Select>
        </Field>
      </div>

      {/* Area / location — full width */}
      <Field label="Area / Location"><Input value={data.area} onChange={e=>set('area',e.target.value)} placeholder="e.g. Dhanmondi Lake" /></Field>

      {/* Latitude and longitude — side by side */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Latitude"><Input type="number" value={data.lat} onChange={e=>set('lat',parseFloat(e.target.value))} /></Field>
        <Field label="Longitude"><Input type="number" value={data.lng} onChange={e=>set('lng',parseFloat(e.target.value))} /></Field>
      </div>

      {/* Status and hand-wash — side by side */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Status">
          {/* Boolean stored as string in the select, converted back on change */}
          <Select value={data.active} onChange={e=>set('active',e.target.value==='true')}>
            <option value="true">🟢 Open</option>
            <option value="false">⚫ Closed</option>
          </Select>
        </Field>
        <Field label="Hand Wash">
          <Select value={data.handWash} onChange={e=>set('handWash',e.target.value)}>
            <option value="clean">🧼 Washes properly</option>
            <option value="gamcha">🧣 Uses gamcha</option>
            <option value="unknown">❓ Unknown</option>
          </Select>
        </Field>
      </div>

      {/* Rating, hygiene, and since year — three columns */}
      <div className="grid grid-cols-3 gap-3">
        <Field label="Rating (0–5)"><Input type="number" value={data.rating} min="0" max="5" step="0.1" onChange={e=>set('rating',parseFloat(e.target.value))} /></Field>
        <Field label="Hygiene (0–5)"><Input type="number" value={data.hygiene} min="0" max="5" step="0.1" onChange={e=>set('hygiene',parseFloat(e.target.value))} /></Field>
        <Field label="Since (year)"><Input value={data.since} onChange={e=>set('since',e.target.value)} placeholder="2015" /></Field>
      </div>

      {/* Price range and timings — side by side */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Price Range"><Input value={data.price} onChange={e=>set('price',e.target.value)} placeholder="৳20–40" /></Field>
        <Field label="Timings"><Input value={data.timings} onChange={e=>set('timings',e.target.value)} placeholder="4PM – 9PM" /></Field>
      </div>

      {/* Speciality and daily sales — full width */}
      <Field label="Speciality"><Input value={data.speciality} onChange={e=>set('speciality',e.target.value)} placeholder="What makes them special?" /></Field>
      <Field label="Daily Sales"><Input value={data.totalSales} onChange={e=>set('totalSales',e.target.value)} placeholder="150+/day" /></Field>

      {/* ── Food details sub-section ── */}
      {/* Divider separates the food section from the vendor fields above */}
      <div className="pt-3" style={{ borderTop: `1px solid ${getTheme(isDark).boxBorder}` }}>
        {/* Sub-section label */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: t.textMuted }}>Food Details</p>
        <div className="flex flex-col gap-3">
          {/* Dish description — textarea for multi-line text */}
          <Field label="Description">
            <textarea value={data.food.description} onChange={e=>setFood('description',e.target.value)}
              rows={2} placeholder="Describe the dish…"
              className="w-full px-3 py-2.5 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              style={{ background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }} />
          </Field>
          {/* Ingredients — comma-separated string; converted to array on save */}
          <Field label="Ingredients (comma separated)">
            <Input value={Array.isArray(data.food.ingredients)?data.food.ingredients.join(', '):data.food.ingredients}
              onChange={e=>setFood('ingredients',e.target.value)} placeholder="Puri, Potato, Tamarind…" />
          </Field>
          {/* Spice level and diet — side by side */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Spice Level">
              <Select value={data.food.spiceLevel} onChange={e=>setFood('spiceLevel',e.target.value)}>
                {['Mild','Medium','Hot'].map(s=><option key={s} value={s}>{s}</option>)}
              </Select>
            </Field>
            <Field label="Diet">
              {/* Boolean stored as string in the select, converted back on change */}
              <Select value={data.food.isVeg} onChange={e=>setFood('isVeg',e.target.value==='true')}>
                <option value="true">🥦 Vegetarian</option>
                <option value="false">🥚 Non-Veg</option>
              </Select>
            </Field>
          </div>
        </div>
      </div>
    </div>
  )
}

// VendorsCrud is the main exported component — renders the search bar, vendor list, and modals
// vendors — current vendor array from AdminPanel state
// onAdd, onUpdate, onDelete — callbacks that mutate the vendor array in AdminPanel
// onToast — callback to show a brief notification message
export default function VendorsCrud({ vendors, onAdd, onUpdate, onDelete, onToast }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)
  // Pre-built style object for inner list rows
  const box = { background: t.boxBg, border: `1px solid ${t.boxBorder}` }

  // search — text used to filter the vendor list by name or area
  const [search,     setSearch]     = useState('')
  // modal — which modal is open: null | 'add' | 'edit'
  const [modal,      setModal]      = useState(null)
  // form — current form field values for add/edit
  const [form,       setForm]       = useState(BLANK)
  // editId — the ID of the vendor being edited (null when adding)
  const [editId,     setEditId]     = useState(null)
  // confirmDel — the vendor object pending deletion (null when not confirming)
  const [confirmDel, setConfirmDel] = useState(null)

  // Filter vendors by name or area matching the search string
  const filtered = vendors.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.area.toLowerCase().includes(search.toLowerCase())
  )

  // Reset the form to blank and open the add modal
  function openAdd()  { setForm({ ...BLANK, food: { ...BLANK.food } }); setModal('add') }
  // Populate the form with the vendor's current data and open the edit modal
  function openEdit(v) {
    // Convert ingredients array to a comma-separated string for the text input
    setForm({ ...v, food: { ...v.food, ingredients: Array.isArray(v.food.ingredients)?v.food.ingredients.join(', '):v.food.ingredients } })
    setEditId(v.id); setModal('edit')
  }
  // normalise converts the ingredients string back to an array before saving
  function normalise(f) {
    return { ...f, food: { ...f.food, ingredients: typeof f.food.ingredients==='string'
      ? f.food.ingredients.split(',').map(s=>s.trim()).filter(Boolean) : f.food.ingredients } }
  }
  // Validate required fields, call onAdd, close modal, and show a toast
  function handleSaveAdd()  { if(!form.name.trim()||!form.area.trim()) return onToast('⚠️ Name and area are required'); onAdd(normalise(form)); setModal(null); onToast(`✅ ${form.name} added`) }
  // Validate required fields, call onUpdate, close modal, and show a toast
  function handleSaveEdit() { if(!form.name.trim()||!form.area.trim()) return onToast('⚠️ Name and area are required'); onUpdate(editId,normalise(form)); setModal(null); onToast(`✅ ${form.name} updated`) }
  // Call onDelete, clear the confirmation state, and show a toast
  function handleDelete(id,name) { onDelete(id); setConfirmDel(null); onToast(`🗑️ ${name} removed`) }

  return (
    <>
      {/* ── Search bar + Add button ── */}
      <div className="flex gap-2 mb-3">
        {/* Search input with icon */}
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: t.textMuted }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search vendor or area…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            style={{ background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }} />
        </div>
        {/* Add vendor button — opens the add modal */}
        <button onClick={openAdd}
          className="px-4 py-2.5 rounded-xl text-sm font-bold text-white flex-shrink-0 transition hover:opacity-90"
          style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
          + Add Vendor
        </button>
      </div>

      {/* ── Scrollable vendor list ── */}
      <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
        {/* Empty state — shown when no vendors match the search */}
        {filtered.length === 0 && <p className="text-center text-sm py-8" style={{ color: t.textMuted }}>No vendors found</p>}
        {/* Render one row per filtered vendor */}
        {filtered.map(v => {
          // Look up the hand-wash config for this vendor
          const hw = HAND_WASH_CONFIG[v.handWash]
          return (
            // Vendor row — icon, name, area, type, hand-wash, status, edit/delete buttons
            <div key={v.id} className="flex items-center justify-between gap-3 p-3 rounded-xl" style={box}>
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Food-type emoji icon */}
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}` }}>
                  {TYPE_EMOJI[v.type]}
                </div>
                <div className="min-w-0">
                  {/* Vendor name */}
                  <p className="text-sm font-semibold truncate" style={{ color: t.textPrimary }}>{v.name}</p>
                  {/* Area and food type */}
                  <p className="text-xs truncate" style={{ color: t.textMuted }}>📍 {v.area} · {v.type}</p>
                  {/* Hand-wash label */}
                  <p className={`text-xs mt-0.5 ${hw.color}`}>{hw.icon} {hw.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Active status dot */}
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${v.active?'text-green-500':'text-gray-400'}`}
                  style={{ background: v.active?'rgba(34,197,94,0.12)':'rgba(100,116,139,0.12)' }}>
                  {v.active ? '🟢' : '⚫'}
                </span>
                {/* Edit button — opens the edit modal pre-filled with this vendor's data */}
                <button onClick={()=>openEdit(v)}
                  className="text-xs px-2.5 py-1 rounded-lg font-semibold transition"
                  style={{ background: 'rgba(99,102,241,0.15)', color: '#6366f1', border: '1px solid rgba(99,102,241,0.3)' }}>
                  ✏️ Edit
                </button>
                {/* Delete button — sets confirmDel to trigger the confirmation modal */}
                <button onClick={()=>setConfirmDel(v)}
                  className="text-xs px-2.5 py-1 rounded-lg font-semibold transition"
                  style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
                  🗑️
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Add modal ── */}
      {modal==='add' && (
        <CrudModal title="Add New Vendor" subtitle="Fill in the vendor details" onClose={()=>setModal(null)}>
          {/* Render the full vendor form with blank initial data */}
          <VendorForm data={form} onChange={setForm} />
          {/* Save button calls handleSaveAdd on click */}
          <SaveBtn onClick={handleSaveAdd} label="➕ Add Vendor" />
        </CrudModal>
      )}

      {/* ── Edit modal ── */}
      {modal==='edit' && (
        <CrudModal title="Edit Vendor" subtitle={`Editing: ${form.name}`} onClose={()=>setModal(null)}>
          {/* Render the full vendor form pre-filled with the selected vendor's data */}
          <VendorForm data={form} onChange={setForm} />
          {/* Save button calls handleSaveEdit on click */}
          <SaveBtn onClick={handleSaveEdit} label="💾 Save Changes" />
        </CrudModal>
      )}

      {/* ── Delete confirmation modal ── */}
      {confirmDel && (
        <CrudModal title="Confirm Delete" subtitle="This action cannot be undone" onClose={()=>setConfirmDel(null)}>
          <div className="flex flex-col items-center gap-4 py-4">
            {/* Large trash icon for visual emphasis */}
            <span className="text-5xl">🗑️</span>
            {/* Confirmation message with the vendor name highlighted */}
            <p className="text-center" style={{ color: t.textPrimary }}>
              Remove <span className="font-bold text-orange-500">{confirmDel.name}</span> from {confirmDel.area}?
            </p>
            {/* Cancel / confirm buttons */}
            <div className="flex gap-3 w-full">
              {/* Cancel — closes the modal without deleting */}
              <button onClick={()=>setConfirmDel(null)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition"
                style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}`, color: t.textMuted }}>
                Cancel
              </button>
              {/* Confirm delete — calls handleDelete with the vendor's ID and name */}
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
