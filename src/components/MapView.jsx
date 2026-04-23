/* ─────────────────────────────────────────────────────────────
   components/MapView.jsx
   Interactive Leaflet map. Switches tile layer between dark
   (CartoDB Dark Matter) and light (CartoDB Positron) based on
   the current theme. Legend bar is also theme-aware.
───────────────────────────────────────────────────────────── */

// useEffect runs the fly-to animation whenever the selected vendor changes
import { useEffect } from 'react'
// MapContainer is the root Leaflet map element
// TileLayer renders the background map tiles (CartoDB dark or light)
// Marker places a pin at each vendor's lat/lng
// Popup shows a small info card when a marker is clicked
// useMap gives access to the Leaflet map instance inside child components
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
// L is the core Leaflet library — used to create custom icons and fix default icon paths
import L from 'leaflet'
// useTheme provides the isDark boolean from ThemeContext
import { useTheme }  from '../context/ThemeContext'
// getTheme returns the full colour token set for the current mode
import { getTheme }  from '../constants/theme'
// VENDORS is the full list of vendor objects
// TYPE_EMOJI maps food type to its display emoji
// HAND_WASH_CONFIG maps handWash key to { icon, label, bg, color }
import { VENDORS, TYPE_EMOJI, HAND_WASH_CONFIG } from '../data/vendors'

/* Fix Leaflet default icon paths broken by Vite bundling */
// Vite's asset hashing breaks Leaflet's internal icon URL resolution — delete the cached getter
delete L.Icon.Default.prototype._getIconUrl
// Point Leaflet to the CDN copies of the default marker images instead
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// makeIcon builds a custom SVG pin for each vendor
// The pin colour reflects the vendor's active status (green ring = open, grey = closed)
function makeIcon(vendor) {
  // Look up the emoji for this vendor's food type
  const emoji = TYPE_EMOJI[vendor.type]
  // Active vendors get a green ring; inactive get a grey ring
  const ring  = vendor.active ? '#22c55e' : '#64748b'
  // Active vendors get a green glow shadow; inactive get no glow
  const glow  = vendor.active ? 'rgba(34,197,94,0.5)' : 'transparent'
  // Build the SVG string — dark pin body is always readable on both map styles
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="52" viewBox="0 0 44 52">
      <filter id="s"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="${glow}"/></filter>
      <ellipse cx="22" cy="48" rx="8" ry="3" fill="rgba(0,0,0,0.25)"/>
      <path d="M22 2 C11 2 3 10 3 21 C3 34 22 50 22 50 C22 50 41 34 41 21 C41 10 33 2 22 2Z"
        fill="#1e1b2e" stroke="${ring}" stroke-width="2.5" filter="url(#s)"/>
      <circle cx="22" cy="21" r="13" fill="rgba(255,255,255,0.08)"/>
      <text x="22" y="26" text-anchor="middle" font-size="15">${emoji}</text>
      ${vendor.active ? `<circle cx="34" cy="10" r="5" fill="#22c55e" stroke="white" stroke-width="1.5"/>` : ''}
    </svg>`
  // Return a Leaflet divIcon so the SVG string is used as the marker HTML
  return L.divIcon({ html: svg, className: '', iconSize: [44,52], iconAnchor: [22,50], popupAnchor: [0,-52] })
}

// FlyTo is a child component that uses the Leaflet map instance to animate to the selected vendor
function FlyTo({ vendor }) {
  // useMap gives access to the parent MapContainer's Leaflet instance
  const map = useMap()
  // Fly to the vendor's coordinates whenever the selected vendor changes
  useEffect(() => {
    if (vendor) map.flyTo([vendor.lat, vendor.lng], 15, { duration: 1.2 })
  }, [vendor, map]) // re-run when vendor or map instance changes
  // This component renders no visible UI — it only triggers a side effect
  return null
}

// VendorPopup renders the content inside a Leaflet Popup (always light background)
function VendorPopup({ vendor }) {
  // Look up the hand-wash config for this vendor
  const hw = HAND_WASH_CONFIG[vendor.handWash]
  return (
    // Narrow container — Leaflet popups have limited width
    <div className="text-xs w-48">
      {/* Top row: emoji icon + name + area */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">{TYPE_EMOJI[vendor.type]}</span>
        <div>
          {/* Vendor name */}
          <p className="font-bold text-gray-900 text-sm leading-tight">{vendor.name}</p>
          {/* Location area */}
          <p className="text-gray-500">{vendor.area}</p>
        </div>
      </div>
      {/* Open/closed status pill */}
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold border mb-2 ${vendor.active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
        {/* Pulsing dot for open, static dot for closed */}
        <span className={`w-1.5 h-1.5 rounded-full inline-block ${vendor.active ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
        {vendor.active ? 'Gamcha Out — Open' : 'No Gamcha — Closed'}
      </span>
      {/* Hand-wash badge */}
      <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-medium mb-2 ${hw.bg} ${hw.color}`}>
        {hw.icon} {hw.label}
      </div>
      {/* Rating and price stats */}
      <div className="grid grid-cols-2 gap-1 text-center">
        <div className="bg-gray-50 rounded-lg p-1.5">
          <p className="text-gray-400 text-xs">Rating</p>
          <p className="font-bold text-yellow-600">⭐ {vendor.rating}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-1.5">
          <p className="text-gray-400 text-xs">Price</p>
          <p className="font-bold text-gray-700">{vendor.price}</p>
        </div>
      </div>
      {/* Timings */}
      <p className="mt-2 text-gray-400 text-xs">🕐 {vendor.timings}</p>
    </div>
  )
}

// MapView is the main exported component — renders the map and the legend bar below it
export default function MapView({ selected, onSelect }) {
  // Read current theme mode
  const { isDark } = useTheme()
  // Get the colour tokens for the current mode
  const t = getTheme(isDark)

  // Switch tile URL based on theme — dark map for dark mode, light map for light mode
  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'

  return (
    // Outer wrapper — rounded corners, shadow, and a theme-aware border
    <div className="rounded-2xl overflow-hidden shadow-2xl transition-all duration-300"
      style={{ border: `1px solid ${t.cardBorder}` }}>
      {/* Fixed-height map container */}
      <div style={{ height: '480px' }}>
        {/* MapContainer initialises Leaflet — centred on Dhaka at zoom 12 */}
        <MapContainer center={[23.78, 90.40]} zoom={12}
          style={{ height: '100%', width: '100%' }} zoomControl scrollWheelZoom>
          {/* TileLayer renders the background map tiles — URL switches with theme */}
          <TileLayer url={tileUrl}
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
            maxZoom={19} />
          {/* FlyTo animates the map to the selected vendor's position */}
          <FlyTo vendor={selected} />
          {/* Render one Marker per vendor */}
          {VENDORS.map(v => (
            <Marker key={v.id} position={[v.lat, v.lng]} icon={makeIcon(v)}
              // Clicking a marker selects the vendor (updates App state)
              eventHandlers={{ click: () => onSelect(v) }}>
              {/* Popup appears on marker click — contains the VendorPopup card */}
              <Popup><VendorPopup vendor={v} /></Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* ── Legend bar below the map ── */}
      <div className="px-4 py-3 flex items-center gap-5 flex-wrap text-xs transition-all duration-300"
        style={{ background: t.boxBg, borderTop: `1px solid ${t.boxBorder}` }}>
        {/* Open indicator */}
        <span className="flex items-center gap-1.5" style={{ color: t.textMuted }}>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" /> Open (gamcha out)
        </span>
        {/* Closed indicator */}
        <span className="flex items-center gap-1.5" style={{ color: t.textMuted }}>
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" /> Closed
        </span>
        {/* Food type legend items */}
        <span style={{ color: t.textMuted }}>🥙 Vel Puri</span>
        <span style={{ color: t.textMuted }}>🫙 Fuska</span>
        {/* Attribution pushed to the right */}
        <span className="ml-auto text-xs" style={{ color: t.textFaint }}>© OpenStreetMap · CARTO</span>
      </div>
    </div>
  )
}
