export default function StatusBadge({ active, size = 'md' }) {
  const base = 'inline-flex items-center gap-1.5 rounded-full font-semibold border'
  const sizes = { sm: 'px-2 py-0.5 text-xs', md: 'px-2.5 py-1 text-xs' }
  const style = active
    ? 'bg-green-50 text-green-700 border-green-200'
    : 'bg-gray-100 text-gray-500 border-gray-200'

  return (
    <span className={`${base} ${sizes[size]} ${style}`}>
      {active
        ? <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
        : <span className="w-2 h-2 rounded-full bg-gray-400 inline-block" />}
      {active ? 'Gamcha Out — Open' : 'No Gamcha — Closed'}
    </span>
  )
}
