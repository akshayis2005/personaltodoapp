import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'day-to-day-auth'

function loadAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { user: null, users: [], error: null }
    const parsed = JSON.parse(raw)
    return {
      user: parsed.user || null,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      error: null,
    }
  } catch {
    return { user: null, users: [], error: null }
  }
}

export function saveAuth(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user: state.user, users: state.users })
    )
  } catch {
    return
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: loadAuth(),
  reducers: {
    register(state, action) {
      const { name, email, password } = action.payload
      const normalized = email.trim().toLowerCase()
      const exists = state.users.find((u) => u.email === normalized)
      if (exists) {
        state.error = 'An account with this email already exists.'
        return
      }
      const user = { name: name.trim(), email: normalized, password }
      state.users.push(user)
      state.user = { name: user.name, email: user.email }
      state.error = null
    },
    login(state, action) {
      const { email, password } = action.payload
      const normalized = email.trim().toLowerCase()
      const found = state.users.find((u) => u.email === normalized)
      if (!found || found.password !== password) {
        state.error = 'Invalid email or password.'
        return
      }
      state.user = { name: found.name, email: found.email }
      state.error = null
    },
    logout(state) {
      state.user = null
      state.error = null
    },
    clearAuthError(state) {
      state.error = null
    },
  },
})

export const { register, login, logout, clearAuthError } = authSlice.actions
export default authSlice.reducer
