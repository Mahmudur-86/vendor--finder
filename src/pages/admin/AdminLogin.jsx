/* ─────────────────────────────────────────────────────────────
   pages/admin/AdminLogin.jsx
   Full-screen login page — theme-aware for dark/light mode.
───────────────────────────────────────────────────────────── */

import { useState } from 'react'
import { SUPER_ADMIN } from '../../data/admins'
import { AppBlobs }    from '../../components/ui/Blobs'
import { useTheme }    from '../../context/ThemeContext'
import { getTheme }    from '../../constants/theme'

export default function AdminLogin({ onLogin, onBack }) {
  const { isDark } = useTheme()
  const t = getTheme(isDark)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  function handleSubmit(e) {
    e.preventDefault(); setError(''); setLoading(true)
    setTimeout(() => {
      if (username.trim()===SUPER_ADMIN.username && password===SUPER_ADMIN.password) {
        onLogin(SUPER_ADMIN)
      } else {
        setError('Invalid credentials. Access denied.')
        setLoading(false)
      }
    }, 800)
  }

  const inputStyle = { background: t.inputBg, border: `1px solid ${t.inputBorder}`, color: t.textPrimary }
  const card = { background: t.cardBg, border: `1px solid ${t.cardBorder}`, backdropFilter: 'blur(24px)' }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 transition-all duration-300"
      style={{ background: t.bg }}>
      {isDark && <AppBlobs />}

      <div className="relative w-full max-w-sm">
        {/* Back link */}
        <button onClick={onBack}
          className="flex items-center gap-1.5 text-sm mb-6 transition"
          style={{ color: t.textMuted }}>
          ← Back to Vendor Map
        </button>

        <div className="rounded-3xl p-8 shadow-2xl" style={card}>
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-2xl"
                style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 12px 32px rgba(249,115,22,0.5)' }}>
                🗑️
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-sm border-2"
                style={{ background: isDark ? '#1a0a2e' : '#fff', borderColor: t.cardBorder }}>
                🔐
              </div>
            </div>
            <h1 className="text-xl font-bold tracking-tight" style={{ color: t.textPrimary }}>Admin Portal</h1>
            <p className="text-xs mt-1 text-center" style={{ color: t.textMuted }}>
              Street Vendor &amp; Waste Management<br />Dhaka City Corporation
            </p>
          </div>

          {/* Restricted notice */}
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs mb-5"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(248,113,113,0.25)' }}>
            <span>🔒</span>
            <span className="text-red-500">Restricted access — authorised personnel only</span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest block mb-1.5" style={{ color: t.textMuted }}>Username</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm select-none" style={{ color: t.textMuted }}>👤</span>
                <input type="text" value={username} onChange={e=>setUsername(e.target.value)}
                  placeholder="Enter admin username" autoComplete="username" required
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition"
                  style={inputStyle} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest block mb-1.5" style={{ color: t.textMuted }}>Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm select-none" style={{ color: t.textMuted }}>🔒</span>
                <input type={showPass?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)}
                  placeholder="Enter password" autoComplete="current-password" required
                  className="w-full pl-9 pr-10 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition"
                  style={inputStyle} />
                <button type="button" onClick={()=>setShowPass(p=>!p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition text-sm"
                  style={{ color: t.textMuted }}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs text-red-500 font-medium"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(248,113,113,0.25)' }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white mt-1 transition-all duration-200"
              style={loading
                ? { background: t.boxBg, cursor: 'not-allowed', color: t.textMuted }
                : { background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 20px rgba(249,115,22,0.4)' }}>
              {loading
                ? <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-orange-300 border-t-orange-600 rounded-full animate-spin inline-block" />
                    Verifying…
                  </span>
                : '🔐 Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-5 pt-5" style={{ borderTop: `1px solid ${t.boxBorder}` }}>
            <p className="text-xs text-center mb-2" style={{ color: t.textFaint }}>Demo credentials</p>
            <button onClick={()=>{setUsername(SUPER_ADMIN.username);setPassword(SUPER_ADMIN.password);setError('')}}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition"
              style={{ background: t.boxBg, border: `1px solid ${t.boxBorder}` }}>
              <span className="flex items-center gap-2">
                <span className="text-base">{SUPER_ADMIN.avatar}</span>
                <span>
                  <span className="font-bold" style={{ color: t.textPrimary }}>{SUPER_ADMIN.username}</span>
                  <span className="ml-1" style={{ color: t.textMuted }}>· {SUPER_ADMIN.role}</span>
                </span>
              </span>
              <span className="text-orange-500 font-medium">click to fill →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
