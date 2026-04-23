import { useState } from 'react'
import { SUPER_ADMIN } from '../data/admins'

export default function AdminLogin({ onLogin, onBack }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      if (username.trim() === SUPER_ADMIN.username && password === SUPER_ADMIN.password) {
        onLogin(SUPER_ADMIN)
      } else {
        setError('Invalid credentials. Access denied.')
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 30%, #1e3a5f 65%, #0f2027 100%)' }}>

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #f97316, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-10 -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }} />
      </div>

      <div className="relative w-full max-w-sm">
        <button onClick={onBack}
          className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm mb-6 transition">
          ← Back to Vendor Map
        </button>

        <div className="rounded-3xl p-8 shadow-2xl"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(24px)' }}>

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-2xl"
                style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)', boxShadow: '0 12px 32px rgba(249,115,22,0.5)' }}>
                🗑️
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-sm border-2"
                style={{ background: '#1a0a2e', borderColor: 'rgba(255,255,255,0.15)' }}>
                🔐
              </div>
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Admin Portal</h1>
            <p className="text-xs text-white/40 mt-1 text-center">Street Vendor & Waste Management<br/>Dhaka City Corporation</p>
          </div>

          {/* Restricted notice */}
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs mb-5"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(248,113,113,0.2)' }}>
            <span>🔒</span>
            <span className="text-red-300/80">Restricted access — authorised personnel only</span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div>
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-1.5">Username</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">👤</span>
                <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                  placeholder="Enter admin username" autoComplete="username" required
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold text-white/40 uppercase tracking-widest block mb-1.5">Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">🔒</span>
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password" autoComplete="current-password" required
                  className="w-full pl-9 pr-10 py-3 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }} />
                <button type="button" onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition text-sm">
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs text-red-400 font-medium"
                style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(248,113,113,0.25)' }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white mt-1 transition-all duration-200"
              style={loading
                ? { background: 'rgba(255,255,255,0.1)', cursor: 'not-allowed', color: 'rgba(255,255,255,0.4)' }
                : { background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 20px rgba(249,115,22,0.4)' }}>
              {loading
                ? <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                    Verifying…
                  </span>
                : '🔐 Sign In'}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-5 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-xs text-white/25 text-center mb-2">Demo credentials</p>
            <button onClick={() => { setUsername(SUPER_ADMIN.username); setPassword(SUPER_ADMIN.password); setError('') }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition hover:bg-white/10"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span className="flex items-center gap-2">
                <span className="text-base">{SUPER_ADMIN.avatar}</span>
                <span>
                  <span className="font-bold text-white/70">{SUPER_ADMIN.username}</span>
                  <span className="text-white/30 ml-1">· {SUPER_ADMIN.role}</span>
                </span>
              </span>
              <span className="text-orange-400/60 font-medium">click to fill →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
