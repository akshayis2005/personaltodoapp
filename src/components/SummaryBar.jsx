import { useDispatch, useSelector } from 'react-redux'
import { clearCompleted, clearSkipped, markAllCompleted } from '../store/todosSlice'
import { selectStats } from '../store/selectors'
import { btnLink } from '../ui'

export default function SummaryBar() {
  const dispatch = useDispatch()
  const stats = useSelector(selectStats)

  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/80 px-6 py-3.5 text-sm text-slate-500 sm:px-8">
      <div>
        <strong className="text-slate-800">{stats.pending}</strong> to do ·{' '}
        <strong className="text-emerald-700">{stats.done} done</strong> ·{' '}
        <strong className="text-amber-700">{stats.skipped} skipped</strong> ·{' '}
        <strong>{stats.percent}%</strong> resolved
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={btnLink}
          disabled={stats.total === 0}
          onClick={() => dispatch(markAllCompleted(stats.pending + stats.skipped > 0))}
        >
          {stats.pending + stats.skipped > 0 ? 'Mark all done' : 'Mark all active'}
        </button>
        <button
          type="button"
          className={btnLink}
          disabled={stats.done === 0}
          onClick={() => dispatch(clearCompleted())}
        >
          Clear done
        </button>
        <button
          type="button"
          className={`${btnLink} text-amber-700 hover:bg-amber-50`}
          disabled={stats.skipped === 0}
          onClick={() => dispatch(clearSkipped())}
        >
          Clear skipped
        </button>
      </div>
    </footer>
  )
}
