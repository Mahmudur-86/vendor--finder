export default function HygieneBar({ score, dark = false }) {
  const pct   = (score / 5) * 100
  const color = score >= 4.5 ? 'bg-green-500' : score >= 3.5 ? 'bg-yellow-400' : 'bg-red-400'
  const track = dark ? 'bg-white/10' : 'bg-gray-100'

  return (
    <div className="flex items-center gap-1.5">
      <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${track}`}>
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`text-xs font-semibold w-5 text-right ${dark ? 'text-white/50' : 'text-gray-600'}`}>{score}</span>
    </div>
  )
}
