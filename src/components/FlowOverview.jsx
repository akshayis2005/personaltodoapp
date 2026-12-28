import { useEffect, useState } from 'react'
import { formatDate } from '../utils/date'

const RADIUS = 88
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const DURATION = 1100

const SEGMENTS = [
  {
    key: 'done',
    label: 'Done',
    color: '#10b981',
    soft: 'bg-emerald-50 text-emerald-800',
    bar: 'bg-emerald-500',
  },
  {
    key: 'skipped',
    label: 'Skipped',
    color: '#f59e0b',
    soft: 'bg-amber-50 text-amber-800',
    bar: 'bg-amber-400',
  },
  {
    key: 'pending',
    label: 'Pending',
    color: '#94a3b8',
    soft: 'bg-slate-100 text-slate-700',
    bar: 'bg-slate-400',
  },
]

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export default function FlowOverview({ date, summary }) {
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0))
  const { total, done, skipped, pending, percent } = summary

  useEffect(() => {
    if (prefersReducedMotion()) return
    let frame
    let start
    function tick(now) {
      if (start === undefined) start = now
      const t = Math.min((now - start) / DURATION, 1)
      setProgress(easeOutCubic(t))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [date, total, done, skipped, pending, percent])

  const counts = { done, skipped, pending }
  const arcs = SEGMENTS.reduce(
    (result, segment) => {
      const full = total ? (counts[segment.key] / total) * CIRCUMFERENCE : 0
      return {
        offset: result.offset + full,
        list: [
          ...result.list,
          {
            ...segment,
            length: full * progress,
            dashOffset: -result.offset * progress,
          },
        ],
      }
    },
    { offset: 0, list: [] }
  ).list

  return (
    <div
      className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around"
      role="img"
      aria-label={`Progress chart for ${formatDate(date)}: ${percent}% resolved, ${done} done, ${skipped} skipped, ${pending} pending`}
    >
      <div className="chart-pop relative h-56 w-56 shrink-0 sm:h-64 sm:w-64">
        <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
          <circle
            cx="110"
            cy="110"
            r={RADIUS}
            fill="none"
            strokeWidth="20"
            className="stroke-slate-200/80"
          />
          {arcs.map((arc) =>
            arc.length > 0 ? (
              <circle
                key={arc.key}
                cx="110"
                cy="110"
                r={RADIUS}
                fill="none"
                stroke={arc.color}
                strokeWidth="20"
                strokeDasharray={`${arc.length} ${CIRCUMFERENCE - arc.length}`}
                strokeDashoffset={arc.dashOffset}
              />
            ) : null
          )}
          <circle
            cx="110"
            cy="110"
            r="68"
            fill="none"
            strokeWidth="1"
            className="stroke-slate-200"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {Math.round(percent * progress)}%
          </span>
          <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
            resolved
          </span>
          <span className="mt-1 text-xs text-slate-400">
            {Math.round(total * progress)} of {total} tasks
          </span>
        </div>
      </div>

      <div className="w-full max-w-sm space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-800">{formatDate(date)}</p>
          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
            {total} tasks
          </span>
        </div>
        {SEGMENTS.map((segment) => {
          const share = total ? (counts[segment.key] / total) * 100 : 0
          return (
            <div
              key={segment.key}
              className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: segment.color }}
                  />
                  {segment.label}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${segment.soft}`}>
                  {Math.round(counts[segment.key] * progress)} ·{' '}
                  {Math.round(share * progress)}%
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${segment.bar}`}
                  style={{ width: `${share * progress}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
