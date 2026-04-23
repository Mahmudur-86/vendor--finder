/* ─────────────────────────────────────────────────────────────
   data/wasteWorkers.js
   Static dataset for waste-management workers and the initial
   waste-level status for each vendor location.

   WASTE_WORKERS  — list of cleaners with availability & contact
   INITIAL_WASTE_STATUS — map of vendorId → waste level used to
                          seed the AdminPanel's wasteStatus state
   WASTE_CONFIG   — display config (colour, icon, label) per level
───────────────────────────────────────────────────────────── */

export const WASTE_WORKERS = [
  { id: 'w1', name: 'Anowar Mia',   phone: '01711-234567', area: 'Dhanmondi / Azimpur',       available: true,  rating: 4.8 },
  { id: 'w2', name: 'Rafiq Bhai',   phone: '01812-345678', area: 'Gulshan / Banani / Badda',   available: true,  rating: 4.6 },
  { id: 'w3', name: 'Sohel Da',     phone: '01913-456789', area: 'Mirpur / Mohammadpur',       available: false, rating: 4.5 },
  { id: 'w4', name: 'Belal Mia',    phone: '01614-567890', area: 'Old Dhaka / Lalbagh / Wari', available: true,  rating: 4.7 },
  { id: 'w5', name: 'Jahangir Da',  phone: '01715-678901', area: 'Shahbag / Ramna / Farmgate', available: true,  rating: 4.4 },
  { id: 'w6', name: 'Kauser Bhai',  phone: '01816-789012', area: 'Uttara / Bashundhara',       available: false, rating: 4.3 },
  { id: 'w7', name: 'Masum Mia',    phone: '01917-890123', area: 'Motijheel / Paltan / Naya Paltan', available: true, rating: 4.6 },
  { id: 'w8', name: 'Delwar Bhai',  phone: '01618-901234', area: 'Khilgaon / Bashabo / Demra', available: true,  rating: 4.5 },
]

// Waste level for each vendor location — 'clean' | 'moderate' | 'dirty' | 'critical'
export const INITIAL_WASTE_STATUS = {
  1:  'moderate', 2:  'dirty',    3:  'clean',    4:  'critical',
  5:  'moderate', 6:  'clean',    7:  'dirty',    8:  'moderate',
  9:  'critical', 10: 'dirty',    11: 'moderate', 12: 'clean',
  13: 'dirty',    14: 'critical', 15: 'moderate', 16: 'dirty',
  17: 'clean',    18: 'moderate', 19: 'clean',    20: 'critical',
  21: 'dirty',    22: 'moderate', 23: 'critical', 24: 'dirty',
  25: 'clean',    26: 'moderate', 27: 'dirty',    28: 'moderate',
  29: 'critical', 30: 'dirty',    31: 'moderate', 32: 'clean',
  33: 'moderate', 34: 'dirty',
}

export const WASTE_CONFIG = {
  clean:    { label: 'Clean',    color: 'text-green-400',  bg: 'rgba(34,197,94,0.15)',   border: 'rgba(74,222,128,0.3)',  icon: '✅', dot: '#22c55e' },
  moderate: { label: 'Moderate', color: 'text-yellow-400', bg: 'rgba(234,179,8,0.15)',   border: 'rgba(250,204,21,0.3)',  icon: '⚠️', dot: '#eab308' },
  dirty:    { label: 'Dirty',    color: 'text-orange-400', bg: 'rgba(249,115,22,0.15)',  border: 'rgba(251,146,60,0.3)',  icon: '🗑️', dot: '#f97316' },
  critical: { label: 'Critical', color: 'text-red-400',    bg: 'rgba(239,68,68,0.15)',   border: 'rgba(248,113,113,0.3)', icon: '🚨', dot: '#ef4444' },
}
