import { configureStore } from '@reduxjs/toolkit'
import todosReducer, { loadTodos } from './todosSlice'
import filtersReducer from './filtersSlice'

const STORAGE_KEY = 'day-to-day-todos'

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    filters: filtersReducer,
  },
  preloadedState: {
    todos: loadTodos(STORAGE_KEY),
  },
})

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().todos.items))
  } catch {
    return
  }
})
