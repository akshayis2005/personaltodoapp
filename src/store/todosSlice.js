import { createSlice, nanoid } from '@reduxjs/toolkit'
import { todayISO } from '../utils/date'

export function loadTodos(key) {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return { items: [] }
    return {
      items: parsed.map((item) => {
        const status = item.status || (item.skipped ? 'skipped' : item.completed ? 'done' : 'pending')
        return {
          ...item,
          date: item.date || todayISO(),
          priority: item.priority || 'medium',
          notes: item.notes || '',
          important: Boolean(item.important),
          status,
          completed: status === 'done',
          skipped: status === 'skipped',
        }
      }),
    }
  } catch {
    return { items: [] }
  }
}

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [] },
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare({ title, notes = '', date = todayISO(), priority = 'medium' }) {
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            notes: notes.trim(),
            date,
            priority,
            status: 'pending',
            completed: false,
            skipped: false,
            important: false,
            createdAt: new Date().toISOString(),
          },
        }
      },
    },
    toggleTodo(state, action) {
      const todo = state.items.find((item) => item.id === action.payload)
      if (!todo) return
      todo.status = todo.status === 'done' ? 'pending' : 'done'
      todo.completed = todo.status === 'done'
      todo.skipped = false
    },
    skipTodo(state, action) {
      const todo = state.items.find((item) => item.id === action.payload)
      if (!todo) return
      todo.status = todo.status === 'skipped' ? 'pending' : 'skipped'
      todo.skipped = todo.status === 'skipped'
      todo.completed = false
    },
    setTodoStatus(state, action) {
      const { id, status } = action.payload
      const todo = state.items.find((item) => item.id === id)
      if (!todo) return
      todo.status = status
      todo.completed = status === 'done'
      todo.skipped = status === 'skipped'
    },
    toggleImportant(state, action) {
      const todo = state.items.find((item) => item.id === action.payload)
      if (todo) todo.important = !todo.important
    },
    editTodo(state, action) {
      const { id, title, notes, date, priority } = action.payload
      const todo = state.items.find((item) => item.id === id)
      if (!todo) return
      todo.title = title.trim() || todo.title
      todo.notes = notes.trim()
      todo.date = date
      todo.priority = priority
    },
    deleteTodo(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    markAllCompleted(state, action) {
      const done = action.payload ?? true
      state.items.forEach((item) => {
        item.status = done ? 'done' : 'pending'
        item.completed = done
        item.skipped = false
      })
    },
    clearCompleted(state) {
      state.items = state.items.filter((item) => item.status !== 'done')
    },
    clearSkipped(state) {
      state.items = state.items.filter((item) => item.status !== 'skipped')
    },
  },
})

export const {
  addTodo,
  toggleTodo,
  skipTodo,
  setTodoStatus,
  toggleImportant,
  editTodo,
  deleteTodo,
  markAllCompleted,
  clearCompleted,
  clearSkipped,
} = todosSlice.actions

export default todosSlice.reducer
