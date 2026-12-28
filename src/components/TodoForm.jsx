import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../store/todosSlice'
import { todayISO } from '../utils/date'
import { btnGhost, btnPrimary, inputClass } from '../ui'

const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

export default function TodoForm() {
  const dispatch = useDispatch()
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [date, setDate] = useState(todayISO())
  const [priority, setPriority] = useState('medium')
  const [showNotes, setShowNotes] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    dispatch(addTodo({ title, notes, date: date || todayISO(), priority }))
    setTitle('')
    setNotes('')
    setPriority('medium')
    setDate(todayISO())
    setShowNotes(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 border-b border-slate-200 px-8 py-6 sm:px-10"
    >
      <div className="flex flex-wrap gap-2.5">
        <input
          id="task-title-input"
          className={`${inputClass} min-w-[200px] flex-1 py-3 text-base`}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to be done today?"
          aria-label="Task title"
          autoFocus
        />
        <button className={btnPrimary} type="submit" disabled={!title.trim()}>
          Add task
        </button>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Date</span>
          <input
            className={inputClass}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            aria-label="Task date"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Priority</span>
          <select
            className={inputClass}
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Task priority"
          >
            {PRIORITIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <button
          className={`${btnGhost} ${showNotes ? 'bg-indigo-100 text-indigo-800' : ''}`}
          type="button"
          onClick={() => setShowNotes((value) => !value)}
        >
          {showNotes ? 'Hide notes' : 'Add notes'}
        </button>
      </div>
      {showNotes && (
        <textarea
          className={`${inputClass} w-full resize-y`}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Optional details for this task..."
          rows={2}
          aria-label="Task notes"
        />
      )}
    </form>
  )
}
