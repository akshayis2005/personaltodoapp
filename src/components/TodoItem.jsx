import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteTodo, editTodo, skipTodo, toggleImportant, toggleTodo } from '../store/todosSlice'
import { dateLabel, todayISO } from '../utils/date'
import { btnGhost, btnPrimary, inputClass } from '../ui'

const PRIORITY_BADGE = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700',
}

export default function TodoItem({ todo }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [notes, setNotes] = useState(todo.notes)
  const [date, setDate] = useState(todo.date)
  const [priority, setPriority] = useState(todo.priority)

  const isOverdue = todo.status === 'pending' && todo.date < todayISO()

  function startEditing() {
    setTitle(todo.title)
    setNotes(todo.notes)
    setDate(todo.date)
    setPriority(todo.priority)
    setIsEditing(true)
  }

  function handleSave(event) {
    event.preventDefault()
    dispatch(editTodo({ id: todo.id, title, notes, date, priority }))
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="px-6 py-4 sm:px-8">
        <form onSubmit={handleSave} className="flex flex-col gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
          <input
            className={`${inputClass} w-full font-semibold`}
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="Edit task title"
            autoFocus
          />
          <div className="flex flex-wrap gap-2">
            <input
              className={inputClass}
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              aria-label="Edit task date"
            />
            <select
              className={inputClass}
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              aria-label="Edit task priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <textarea
            className={`${inputClass} w-full resize-y`}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Notes"
            rows={2}
            aria-label="Edit task notes"
          />
          <div className="flex gap-2">
            <button className={`${btnPrimary} px-3.5 py-2 text-xs`} type="submit">
              Save
            </button>
            <button
              className={`${btnGhost} px-3.5 py-2 text-xs`}
              type="button"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className="group flex items-start gap-3 border-b border-slate-100 px-6 py-4 transition last:border-b-0 hover:bg-slate-50/80 sm:px-8">
      <label className="relative mt-0.5 h-5 w-5 shrink-0 cursor-pointer">
        <input
          type="checkbox"
          className="peer absolute h-full w-full cursor-pointer opacity-0"
          checked={todo.status === 'done'}
          onChange={() => dispatch(toggleTodo(todo.id))}
          aria-label={`Mark "${todo.title}" as ${todo.status === 'done' ? 'not done' : 'done'}`}
        />
        <span className="flex h-5 w-5 items-center justify-center rounded-md border-2 border-slate-400 bg-white transition peer-checked:border-emerald-500 peer-checked:bg-emerald-500 peer-focus-visible:ring-4 peer-focus-visible:ring-emerald-500/30" />
        <svg
          className="pointer-events-none absolute inset-0 m-auto hidden h-3 w-3 text-white peer-checked:block"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2 6.5 4.8 9.2 10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>
      <div className="min-w-0 flex-1">
        <p className={`font-semibold break-words ${
          todo.status === 'done'
            ? 'text-slate-400 line-through'
            : todo.status === 'skipped'
              ? 'text-amber-700 line-through decoration-amber-400'
              : 'text-slate-800'
        }`}>
          {todo.title}
        </p>
        {todo.notes && <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-500">{todo.notes}</p>}
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              isOverdue ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {dateLabel(todo.date)}
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${PRIORITY_BADGE[todo.priority]}`}>
            {todo.priority}
          </span>
          {todo.status === 'skipped' && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
              Skipped
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          className={`flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold transition ${
            todo.status === 'skipped'
              ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
              : 'text-slate-400 hover:bg-amber-50 hover:text-amber-700'
          }`}
          onClick={() => dispatch(skipTodo(todo.id))}
          aria-label={todo.status === 'skipped' ? `Unskip "${todo.title}"` : `Skip "${todo.title}"`}
          aria-pressed={todo.status === 'skipped'}
          title={todo.status === 'skipped' ? 'Restore task' : 'Mark as skipped'}
        >
          ↷ Skip
        </button>
        <button
          type="button"
          className={`flex h-8 w-8 items-center justify-center rounded-lg text-base transition hover:bg-slate-200 ${
            todo.important ? 'text-amber-500' : 'text-slate-400 hover:text-slate-700'
          }`}
          onClick={() => dispatch(toggleImportant(todo.id))}
          aria-label={todo.important ? 'Remove star' : 'Star task'}
          aria-pressed={todo.important}
          title={todo.important ? 'Remove star' : 'Star task'}
        >
          ★
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          onClick={startEditing}
          aria-label={`Edit "${todo.title}"`}
          title="Edit"
        >
          ✎
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-100 hover:text-rose-600"
          onClick={() => dispatch(deleteTodo(todo.id))}
          aria-label={`Delete "${todo.title}"`}
          title="Delete"
        >
          ✕
        </button>
      </div>
    </li>
  )
}
