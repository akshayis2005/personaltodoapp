import { useDispatch, useSelector } from 'react-redux'
import {
  resetFilters,
  setDay,
  setPriority,
  setQuery,
  setStatus,
  toggleImportantOnly,
} from '../store/filtersSlice'
import { selectFilters } from '../store/selectors'
import { btnLink, chipOff, chipOn, inputClass } from '../ui'

const STATUS_TABS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'To do' },
  { value: 'done', label: 'Done' },
  { value: 'skipped', label: 'Skipped' },
]

const DAY_OPTIONS = [
  { value: 'all', label: 'All days' },
  { value: 'today', label: 'Today' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'overdue', label: 'Overdue' },
]

export default function FilterBar() {
  const dispatch = useDispatch()
  const filters = useSelector(selectFilters)
  const hasFilters =
    filters.status !== 'all' ||
    filters.day !== 'all' ||
    filters.priority !== 'all' ||
    filters.query !== '' ||
    filters.importantOnly

  return (
    <section
      aria-label="Filter tasks"
      className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/80 px-8 py-4 sm:px-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-200/80 p-1" role="tablist" aria-label="Task status">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={filters.status === tab.value}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                filters.status === tab.value
                  ? 'bg-white text-indigo-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              onClick={() => dispatch(setStatus(tab.value))}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <input
          className={`${inputClass} w-full max-w-[320px] py-2`}
          type="search"
          value={filters.query}
          onChange={(event) => dispatch(setQuery(event.target.value))}
          placeholder="Search tasks..."
          aria-label="Search tasks"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {DAY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={filters.day === option.value ? chipOn : chipOff}
              onClick={() => dispatch(setDay(option.value))}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by priority"
            className={`${inputClass} py-1.5 text-xs`}
            value={filters.priority}
            onChange={(event) => dispatch(setPriority(event.target.value))}
          >
            <option value="all">Any priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            type="button"
            className={filters.importantOnly ? chipOn : chipOff}
            aria-pressed={filters.importantOnly}
            onClick={() => dispatch(toggleImportantOnly())}
          >
            ★ Starred
          </button>
          {hasFilters && (
            <button type="button" className={btnLink} onClick={() => dispatch(resetFilters())}>
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
