import { useSelector } from 'react-redux'
import { selectStats } from '../store/selectors'
import { formatLongDate, todayISO } from '../utils/date'

export default function Header() {
  const stats = useSelector(selectStats)

  return (
    <header className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 px-6 py-7 text-white sm:px-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
            {formatLongDate(todayISO())}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Day to Day</h1>
          <p className="mt-2 text-sm text-indigo-100">
            Plan your day, mark what is done, and track what you skip.
          </p>
        </div>
        <div className="min-w-[220px] rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-3 text-xs font-medium text-indigo-100">
            <span>Today&apos;s flow</span>
            <strong className="text-sm text-white">
              {stats.todayDone + stats.todaySkipped}/{stats.todayTotal}
            </strong>
          </div>
          <div className="my-2.5 flex h-2 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full bg-emerald-300 transition-all duration-300"
              style={{
                width: `${
                  stats.todayTotal === 0
                    ? 0
                    : Math.round((stats.todayDone / stats.todayTotal) * 100)
                }%`,
              }}
            />
            <div
              className="h-full bg-amber-300 transition-all duration-300"
              style={{
                width: `${
                  stats.todayTotal === 0
                    ? 0
                    : Math.round((stats.todaySkipped / stats.todayTotal) * 100)
                }%`,
              }}
            />
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-xs text-indigo-100">
            <span>{stats.todayDone} done</span>
            <span>{stats.todaySkipped} skipped</span>
            {stats.overdue > 0 && (
              <span className="font-semibold text-rose-200">{stats.overdue} overdue</span>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
