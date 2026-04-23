/* ─────────────────────────────────────────────────────────────
   constants/theme.js
   Design tokens using named Tailwind-compatible color values.
   No rgba() — all colors use hex or named values so they are
   readable and maintainable.
───────────────────────────────────────────────────────────── */

/* ── Dark mode tokens ── */
// All color values for dark mode; components read these via getTheme(true)
const dark = {
  bg:           'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 30%, #1e3a5f 65%, #0f2027 100%)', // deep purple-to-navy page background
  headerBg:     '#0f0a1ecc',          /* slate-950 @ 80% — frosted glass header */
  headerBorder: '#ffffff1a',          /* white/10 — subtle header bottom border */
  tabBarBg:     '#ffffff0f',          /* white/6 — pill container background */
  tabBarBorder: '#ffffff1a',          /* white/10 — pill container border */
  tabInactive:  '#ffffff80',          /* white/50 — unselected tab label colour */
  cardBg:       '#ffffff0f',          /* white/6 — card surface */
  cardBorder:   '#ffffff1f',          /* white/12 — card border */
  boxBg:        '#ffffff0d',          /* white/5 — inner box / stat cell background */
  boxBorder:    '#ffffff14',          /* white/8 — inner box border */
  inputBg:      '#ffffff14',          /* white/8 — form input background */
  inputBorder:  '#ffffff1f',          /* white/12 — form input border */
  textPrimary:  '#ffffff',            // full-white primary text
  textMuted:    '#ffffff66',          /* white/40 — secondary / label text */
  textFaint:    '#ffffff33',          /* white/20 — tertiary / hint text */
  scrollThumb:  '#ffffff33',          // custom scrollbar thumb colour
  backdropFilter: 'blur(20px)',       // frosted-glass blur applied to cards
}

/* ── Light mode tokens ── */
// All color values for light mode; components read these via getTheme(false)
const light = {
  bg:           'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 40%, #e2e8f0 100%)', // light grey page background
  headerBg:     '#ffffffd9',          /* white @ 85% — frosted glass header */
  headerBorder: '#00000014',          /* black/8 — subtle header bottom border */
  tabBarBg:     '#0000000d',          /* black/5 — pill container background */
  tabBarBorder: '#00000014',          /* black/8 — pill container border */
  tabInactive:  '#00000073',          /* black/45 — unselected tab label colour */
  cardBg:       '#ffffffd9',          /* white/85 — card surface */
  cardBorder:   '#0000001a',          /* black/10 — card border */
  boxBg:        '#00000008',          /* black/3 — inner box / stat cell background */
  boxBorder:    '#00000012',          /* black/7 — inner box border */
  inputBg:      '#0000000a',          /* black/4 — form input background */
  inputBorder:  '#0000001f',          /* black/12 — form input border */
  textPrimary:  '#0f172a',            // slate-900 primary text
  textMuted:    '#0f172a80',          /* slate-900/50 — secondary / label text */
  textFaint:    '#0f172a4d',          /* slate-900/30 — tertiary / hint text */
  scrollThumb:  '#00000026',          // custom scrollbar thumb colour
  backdropFilter: 'blur(20px)',       // frosted-glass blur applied to cards
}

/**
 * getTheme(isDark) — returns the full token set for the current mode.
 * Pass the `isDark` boolean from useTheme() to get the right palette.
 */
export function getTheme(isDark) {
  return isDark ? dark : light
}

/* ── Shared tokens ── */
// Orange gradient used for active tabs, primary buttons, and accents
export const orangeGradient = 'linear-gradient(135deg, #f97316, #ea580c)'
// Raw orange hex for one-off colour references
export const ORANGE = '#f97316'

/* ── Legacy named exports (kept for backward compatibility) ── */
// BG_APP was the original dark background before getTheme() was introduced
export const BG_APP    = dark.bg
// glassCard is a pre-built style object for dark glass cards
export const glassCard = { background: dark.cardBg, border: `1px solid ${dark.cardBorder}`, backdropFilter: dark.backdropFilter }
// innerBox is a pre-built style object for dark inner stat boxes
export const innerBox  = { background: dark.boxBg,  border: `1px solid ${dark.boxBorder}` }
