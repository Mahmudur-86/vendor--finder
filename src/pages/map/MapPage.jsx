/* ─────────────────────────────────────────────────────────────
   pages/map/MapPage.jsx
   The main vendor-map view. Renders the sidebar (Filters +
   VendorCard list) and the main area (MapView + VendorDetail).
   All filtering, sorting, and selection logic lives here so
   App.jsx stays a clean router.

   Props:
     wasteStatus  object  — { vendorId: level } from App state
     search       string  — search query from Header (owned by App)
───────────────────────────────────────────────────────────── */

import { useState, useMemo } from 'react'
import { VENDORS } from '../../data/vendors'

/* Feature components — Header is rendered by App.jsx, not here */
import Filters      from '../../components/Filters'
import VendorCard   from '../../components/VendorCard'
import MapView      from '../../components/MapView'
import VendorDetail from '../../components/VendorDetail'

export default function MapPage({ wasteStatus, search }) {
  /* Which vendor is selected (shown in detail panel + map fly-to) */
  const [selected, setSelected] = useState(null)

  /* Filter and sort state — search comes from App via Header */
  const [filter,       setFilter]       = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortBy,       setSortBy]       = useState('default')

  /* Derived filtered + sorted list — recomputed only when deps change */
  const filtered = useMemo(() => {
    let list = VENDORS.filter(v => {
      const typeMatch   = filter === 'All' || v.type === filter
      const statusMatch = statusFilter === 'All' || (statusFilter === 'Open' ? v.active : !v.active)
      const searchMatch =
        search === '' ||
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.area.toLowerCase().includes(search.toLowerCase())
      return typeMatch && statusMatch && searchMatch
    })

    /* Apply sort */
    if (sortBy === 'rating')  list = [...list].sort((a, b) => b.rating  - a.rating)
    if (sortBy === 'hygiene') list = [...list].sort((a, b) => b.hygiene - a.hygiene)
    if (sortBy === 'price')   list = [...list].sort((a, b) => parseInt(a.price) - parseInt(b.price))

    return list
  }, [filter, statusFilter, sortBy, search])

  return (
    <div className="flex flex-col lg:flex-row gap-6">

      {/* ── Left sidebar: filters + vendor card list ── */}
      <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-4">

        {/* Filter controls */}
        <Filters
          filter={filter}             setFilter={setFilter}
          statusFilter={statusFilter} setStatusFilter={setStatusFilter}
          sortBy={sortBy}             setSortBy={setSortBy}
          total={VENDORS.length}      shown={filtered.length}
        />

        {/* Scrollable vendor card list */}
        <div className="flex flex-col gap-3 overflow-y-auto max-h-[calc(100vh-320px)] pr-1
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-white/5
          [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20">

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-4xl mb-2">🔍</p>
              <p className="text-white/40 text-sm">No vendors found</p>
            </div>
          )}

          {/* Vendor cards */}
          {filtered.map(v => (
            <VendorCard
              key={v.id}
              vendor={v}
              selected={selected?.id === v.id}
              onClick={setSelected}
              wasteLevel={wasteStatus[v.id]}
            />
          ))}
        </div>
      </aside>

      {/* ── Main area: map + detail panel ── */}
      <main className="flex-1 flex flex-col gap-4">
        {/* Interactive Leaflet map */}
        <MapView
          selected={selected}
          onSelect={setSelected}
          wasteStatus={wasteStatus}
        />
        {/* Vendor detail panel — hidden when nothing is selected */}
        <VendorDetail
          vendor={selected}
          onClose={() => setSelected(null)}
          wasteLevel={wasteStatus[selected?.id]}
        />
      </main>

    </div>
  )
}
