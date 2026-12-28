import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectDayHistory, selectLastCompletedDay } from '../store/selectors'
import { formatLongDate, todayISO } from '../utils/date'
import { btnGhost } from '../ui'
import HeroBackdrop from '../components/HeroBackdrop'

export default function HistoryPage() {
  const history = useSelector(selectDayHistory)
  const lastCompleted = useSelector(selectLastCompletedDay)

  return (
    <div>
      <section className="hero-surface relative overflow-hidden bg-[linear-gradient(120deg,#4338ca_0%,#4f46e5_35%,#1d4ed8_65%,#312e81_100%)] px-8 py-8 text-white sm:px-10">
        <HeroBackdrop />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">Day by day</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">History</h1>
            <p className="mt-2 text-sm text-indigo-100">
              Review every day&apos;s done, skipped, and pending flow.
            </p>
          </div>
          <Link className={`${btnGhost} bg-white/15 text-white hover:bg-white/25 hover:text-white`} to="/flowchart">
            Open flowchart →
          </Link>
        </div>
      </section>

      <section className="px-8 py-7 sm:px-10">
        {history.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No days recorded yet. Add your first task on the Today page.
          </p>
        ) : (
          <ul className="space-y-3">
            {history.map((day) => {
              const isToday = day.date === todayISO()
              const isLastCompleted = lastCompleted && day.date === lastCompleted.date

              return (
                <li
                  key={day.date}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-bold text-slate-800">{formatLongDate(day.date)}</h2>
                        {isToday && <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-700">Today</span>}
                        {isLastCompleted && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">Last complete</span>}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        <span className="font-semibold text-emerald-700">{day.done} done</span> ·{' '}
                        <span className="font-semibold text-amber-700">{day.skipped} skipped</span> ·{' '}
                        <span>{day.pending} pending</span>
                      </p>
                    </div>
                    <Link
                      className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                      to={`/flowchart?date=${day.date}`}
                    >
                      View flowchart →
                    </Link>
                  </div>
                  <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="bg-emerald-500" style={{ width: `${day.total ? (day.done / day.total) * 100 : 0}%` }} />
                    <div className="bg-amber-400" style={{ width: `${day.total ? (day.skipped / day.total) * 100 : 0}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
