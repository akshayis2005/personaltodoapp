import { createSlice } from '@reduxjs/toolkit'

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    status: 'all',
    day: 'all',
    priority: 'all',
    query: '',
    importantOnly: false,
  },
  reducers: {
    setStatus(state, action) {
      state.status = action.payload
    },
    setDay(state, action) {
      state.day = action.payload
    },
    setPriority(state, action) {
      state.priority = action.payload
    },
    setQuery(state, action) {
      state.query = action.payload
    },
    toggleImportantOnly(state) {
      state.importantOnly = !state.importantOnly
    },
    resetFilters(state) {
      state.status = 'all'
      state.day = 'all'
      state.priority = 'all'
      state.query = ''
      state.importantOnly = false
    },
  },
})

export const {
  setStatus,
  setDay,
  setPriority,
  setQuery,
  toggleImportantOnly,
  resetFilters,
} = filtersSlice.actions

export default filtersSlice.reducer
