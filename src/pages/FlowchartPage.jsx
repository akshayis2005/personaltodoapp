import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import FlowOverview from '../components/FlowOverview'
import {
  makeSelectDayFlow,
  selectDayHistory,
  selectItems,
  selectLastCompletedDay,
  summarize,
} from '../store/selectors'
import { setTodoStatus } from '../store/todosSlice'
import { dateLabel, formatLongDate, todayISO } from '../utils/date'
import { btnGhost, chipOff, chipOn } from '../ui'
import HeroBackdrop from '../components/HeroBackdrop'

const EMPTY_TODOS = []

const OUTCOMES = [
  {
    status: 'done',
    label: '✓ Done',
    active: 'bg-emerald-500 text-white border-emerald-500',
    idle: 'border-emerald-200 text-emerald-700 hover:bg-emerald-50',
  },
  {
    status: 'skipped',
    label: '↷ Skipped',
    active: 'bg-amber-500 text-white border-amber-500',
    idle: 'border-amber-200 text-amber-700 hover:bg-amber-50',
  },
  {
    status: 'pending',
    label: '○ Pending',
    active: 'bg-slate-600 text-white border-slate-600',
    idle: 'border-slate-200 text-slate-600 hover:bg-slate-100',
  },
]

function FlowTaskRow({ todo, onSelect }) {
  const isOverdue = todo.status === 'pending' && todo.date < todayISO()

  return (
    <li className="relative pl-8">
      <span
        className={`absolute left-2 top-6 h-3 w-3 rounded-full border-2 border-white shadow ${
          todo.status === 'done'
            ? 'bg-emerald-500'
            : todo.status === 'skipped'
              ? 'bg-amber-500'
              : 'bg-slate-300'
        }`}
      />
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="font-semibold break-words text-slate-800">{todo.title}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              <span className={`rounded-full px-2 py-0.5 ${isOverdue ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'}`}>
                {dateLabel(todo.date)}
              </span>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 capitalize text-indigo-700">
                {todo.priority}
              </span>
              {todo.important && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">★ Starred</span>}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {OUTCOMES.map((option) => (
              <button
                key={option.status}
                type="button"
                onClick={() => onSelect(todo.id, option.status)}
                aria-pressed={todo.status === option.status}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  todo.status === option.status ? option.active : option.idle
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </li>
  )
}

export default function FlowchartPage() {
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedDate = searchParams.get('date') || todayISO()
  const history = useSelector(selectDayHistory)
  const lastCompleted = useSelector(selectLastCompletedDay)
  const flowSelector = useMemo(() => makeSelectDayFlow(selectedDate), [selectedDate])
  const todos = useSelector(flowSelector)
  const summary = useMemo(() => summarize(todos), [todos])

  const items = useSelector(selectItems)
  const lastCompletedTodos = lastCompleted
    ? items
        .filter((item) => item.date === lastCompleted.date)
        .sort((a, b) => (a.status === b.status ? 0 : a.status === 'done' ? 1 : -1))
    : EMPTY_TODOS

  function selectDate(date) {
    setSearchParams(date === todayISO() ? {} : { date })
  }

  function handleOutcome(id, status) {
    dispatch(setTodoStatus({ id, status }))
  }

  return (
    <div className="divide-y divide-slate-200">
      <section className="hero-surface relative overflow-hidden bg-[linear-gradient(120deg,#4338ca_0%,#4f46e5_35%,#1d4ed8_65%,#312e81_100%)] px-8 py-8 text-white sm:px-10">
        <HeroBackdrop />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">Daily flow</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">Flowchart</h1>
            <p className="mt-2 text-sm text-indigo-100">
              See what was done, what was skipped, and what is still pending.
            </p>
          </div>
          <Link className={`${btnGhost} bg-white/15 text-white hover:bg-white/25 hover:text-white`} to="/history">
            View history →
          </Link>
        </div>
        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-200">
            Day
            <select
              className="rounded-lg border border-white/25 bg-white/15 px-3 py-1.5 text-sm font-semibold text-white outline-none [&>option]:text-slate-900"
              value={selectedDate}
              onChange={(event) => selectDate(event.target.value)}
              aria-label="Select day"
            >
              {!history.some((day) => day.date === selectedDate) && (
                <option value={selectedDate}>{formatLongDate(selectedDate)}</option>
              )}
              {history.map((day) => (
                <option key={day.date} value={day.date}>
                  {formatLongDate(day.date)} ({day.done} done · {day.skipped} skipped)
                </option>
              ))}
            </select>
          </label>
          {selectedDate !== todayISO() && (
            <button type="button" className={chipOn} onClick={() => selectDate(todayISO())}>
              Back to today
            </button>
          )}
        </div>
      </section>

      <section className="px-8 py-7 sm:px-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-800">{formatLongDate(selectedDate)}</h2>
            <p className="text-sm text-slate-500">Click an outcome below to update a task&apos;s path.</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              summary.complete ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'
            }`}
          >
            {summary.complete ? 'Day complete' : `${summary.pending} pending`}
          </span>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-5">
          <FlowOverview key={selectedDate} date={selectedDate} summary={summary} />
        </div>
      </section>

      <section className="px-8 py-7 sm:px-10">
        <h2 className="mb-4 text-base font-bold text-slate-800">Task paths ({todos.length})</h2>
        {todos.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
            No tasks scheduled for this day. Add tasks on the Today page to build a flowchart.
          </p>
        ) : (
          <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-0.5 before:bg-slate-200">
            {todos.map((todo) => (
              <FlowTaskRow key={todo.id} todo={todo} onSelect={handleOutcome} />
            ))}
          </ol>
        )}
      </section>

      <section className="bg-slate-50/80 px-8 py-7 sm:px-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Previous day snapshot</p>
            <h2 className="text-lg font-bold text-slate-800">Last completed flowchart</h2>
          </div>
          {lastCompleted && (
            <button
              type="button"
              className={chipOff}
              onClick={() => selectDate(lastCompleted.date)}
            >
              Open {formatLongDate(lastCompleted.date)} →
            </button>
          )}
        </div>
        {lastCompleted ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-5">
              <FlowOverview
                key={lastCompleted.date}
                date={lastCompleted.date}
                summary={lastCompleted}
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {lastCompletedTodos.map((todo) => (
                <div
                  key={todo.id}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    todo.status === 'done'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <span className="font-bold">{todo.status === 'done' ? '✓' : '↷'}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">{todo.title}</span>
                  <span className="text-[11px] font-bold uppercase">{todo.status}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No completed day yet. A day appears here once all of its tasks are marked done or skipped.
          </p>
        )}
      </section>
    </div>
  )
}
