import { useId } from 'react'
import { formatDate } from '../utils/date'

export default function FlowOverview({ date, summary }) {
  const rawId = useId()
  const markerId = `flow-arrow-${rawId.replace(/:/g, '')}`

  return (
    <svg viewBox="0 0 680 330" className="h-auto w-full" role="img" aria-label={`Flowchart for ${date}`}>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="fill-slate-400" />
        </marker>
      </defs>

      <g className="stroke-slate-300" strokeWidth="2" fill="none" markerEnd={`url(#${markerId})`}>
        <path d="M340 54 L340 82" />
        <path d="M340 132 L340 152 M115 152 L565 152 M115 152 L115 170 M340 152 L340 170 M565 152 L565 170" />
        <path d="M115 228 L115 248 L565 248 L565 228 M340 248 L340 266" />
      </g>

      <rect x="240" y="8" width="200" height="46" rx="12" className="fill-indigo-600" />
      <text x="340" y="27" textAnchor="middle" className="fill-indigo-200 text-[10px] font-bold uppercase tracking-widest">
        Day start
      </text>
      <text x="340" y="44" textAnchor="middle" className="fill-white text-sm font-bold">
        {formatDate(date)}
      </text>

      <rect x="240" y="84" width="200" height="48" rx="12" className="fill-indigo-100 stroke-indigo-300" strokeWidth="1.5" />
      <text x="340" y="104" textAnchor="middle" className="fill-indigo-700 text-[10px] font-bold uppercase tracking-widest">
        Tasks
      </text>
      <text x="340" y="122" textAnchor="middle" className="fill-indigo-900 text-sm font-bold">
        {summary.total} scheduled
      </text>

      <rect x="20" y="172" width="190" height="56" rx="12" className="fill-emerald-500" />
      <text x="115" y="196" textAnchor="middle" className="fill-emerald-50 text-[10px] font-bold uppercase tracking-widest">
        ✓ Done
      </text>
      <text x="115" y="215" textAnchor="middle" className="fill-white text-sm font-bold">
        {summary.done} completed
      </text>

      <rect x="245" y="172" width="190" height="56" rx="12" className="fill-amber-500" />
      <text x="340" y="196" textAnchor="middle" className="fill-amber-50 text-[10px] font-bold uppercase tracking-widest">
        ↷ Skipped
      </text>
      <text x="340" y="215" textAnchor="middle" className="fill-white text-sm font-bold">
        {summary.skipped} set aside
      </text>

      <rect x="470" y="172" width="190" height="56" rx="12" className="fill-slate-400" />
      <text x="565" y="196" textAnchor="middle" className="fill-slate-50 text-[10px] font-bold uppercase tracking-widest">
        ○ Pending
      </text>
      <text x="565" y="215" textAnchor="middle" className="fill-white text-sm font-bold">
        {summary.pending} remaining
      </text>

      <rect x="220" y="268" width="240" height="52" rx="12" className="fill-slate-800" />
      <text x="340" y="289" textAnchor="middle" className="fill-slate-300 text-[10px] font-bold uppercase tracking-widest">
        Day end
      </text>
      <text x="340" y="308" textAnchor="middle" className="fill-white text-sm font-bold">
        {summary.percent}% resolved
      </text>
    </svg>
  )
}
