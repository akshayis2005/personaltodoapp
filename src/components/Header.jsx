import { useSelector } from 'react-redux'
import { selectStats } from '../store/selectors'
import { formatLongDate, todayISO } from '../utils/date'
import HeroBackdrop from './HeroBackdrop'

export default function Header() {
  const stats = useSelector(selectStats)

  function startPlanning() {
    const input = document.getElementById('task-title-input')
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' })
      input.focus({ preventScroll: true })
    }
  }

  return (
    <header className="hero-surface relative overflow-hidden bg-[linear-gradient(120deg,#4338ca_0%,#4f46e5_35%,#1d4ed8_65%,#312e81_100%)] px-8 py-12 text-white sm:px-10 sm:py-14">
      <HeroBackdrop showCards />
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-xl">
          <p className="hero-rise text-xs font-semibold uppercase tracking-wider text-indigo-200">
            {formatLongDate(todayISO())}
          </p>
          <h1 className="hero-rise hero-rise-delay-1 mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Day to Day
          </h1>
          <p className="hero-rise hero-rise-delay-2 mt-3 text-base leading-7 text-indigo-100">
            Plan your day, mark what is done, and track what you skip.
          </p>
          <button
            type="button"
            onClick={startPlanning}
            className="hero-rise hero-rise-delay-3 mt-6 inline-flex items-center gap-2 rounded-xl bg-white/15 px-5 py-2.5 text-sm font-semibold text-white shadow-sm backdrop-blur-sm transition hover:bg-white/25 active:translate-y-px"
          >
            Start planning <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="hero-rise hero-rise-delay-2 min-w-[280px] rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm sm:min-w-[320px]">
          <div className="flex items-center justify-between gap-3 text-sm font-medium text-indigo-100">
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
