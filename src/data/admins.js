/* ─────────────────────────────────────────────────────────────
   data/admins.js
   Static admin credential store.
   In production this would be replaced by a backend auth API.
   Currently holds a single super-admin account used for the
   demo login flow in AdminLogin.jsx.
───────────────────────────────────────────────────────────── */

/** Single super-admin account — full access to all zones */
export const SUPER_ADMIN = {
  id:       'sa1',
  username: 'superadmin',
  password: 'dhaka@2024',
  name:     'Md. Kamal Hossain',
  role:     'Super Admin',
  avatar:   '👨‍💼',
  zone:     'All Zones — Dhaka City',
  email:    'admin@streetvendor.dhaka',
  phone:    '01700-000001',
}
