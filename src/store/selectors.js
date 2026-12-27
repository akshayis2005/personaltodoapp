import { createSelector } from '@reduxjs/toolkit'
import { todayISO } from '../utils/date'

export const selectItems = (state) => state.todos.items
export const selectFilters = (state) => state.filters

export function summarize(items) {
  const done = items.filter((item) => item.status === 'done').length
  const skipped = items.filter((item) => item.status === 'skipped').length
  const total = items.length
  const pending = total - done - skipped
  return {
    total,
    done,
    skipped,
    pending,
    resolved: done + skipped,
    complete: total > 0 && pending === 0,
    percent: total === 0 ? 0 : Math.round(((done + skipped) / total) * 100),
  }
}

export const selectStats = createSelector([selectItems], (items) => {
  const today = todayISO()
  const all = summarize(items)
  const todayItems = items.filter((item) => item.date === today)
  const todaySummary = summarize(todayItems)
  const overdue = items.filter(
    (item) => item.status === 'pending' && item.date < today
  ).length

  return {
    ...all,
    todayTotal: todaySummary.total,
    todayDone: todaySummary.done,
    todaySkipped: todaySummary.skipped,
    todayPending: todaySummary.pending,
    todayPercent: todaySummary.percent,
    overdue,
  }
})

export const selectVisibleTodos = createSelector(
  [selectItems, selectFilters],
  (items, filters) => {
    const today = todayISO()
    const query = filters.query.trim().toLowerCase()

    return items
      .filter((item) => {
        if (filters.status === 'active' && item.status !== 'pending') return false
        if (filters.status === 'done' && item.status !== 'done') return false
        if (filters.status === 'skipped' && item.status !== 'skipped') return false
        if (filters.importantOnly && !item.important) return false
        if (filters.priority !== 'all' && item.priority !== filters.priority) return false
        if (filters.day === 'today' && item.date !== today) return false
        if (filters.day === 'upcoming' && item.date <= today) return false
        if (
          filters.day === 'overdue' &&
          !(item.date < today && item.status === 'pending')
        ) {
          return false
        }
        if (
          query &&
          !item.title.toLowerCase().includes(query) &&
          !item.notes.toLowerCase().includes(query)
        ) {
          return false
        }
        return true
      })
      .sort((a, b) => {
        const order = { pending: 0, skipped: 1, done: 2 }
        if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status]
        if (a.important !== b.important) return a.important ? -1 : 1
        if (a.date !== b.date) return a.date.localeCompare(b.date)
        const rank = { high: 0, medium: 1, low: 2 }
        return rank[a.priority] - rank[b.priority]
      })
  }
)

export const selectDayHistory = createSelector([selectItems], (items) => {
  const byDate = items.reduce((acc, item) => {
    if (!acc[item.date]) acc[item.date] = []
    acc[item.date].push(item)
    return acc
  }, {})

  return Object.keys(byDate)
    .sort((a, b) => b.localeCompare(a))
    .map((date) => ({ date, ...summarize(byDate[date]) }))
})

export const selectLastCompletedDay = createSelector([selectDayHistory], (history) => {
  const today = todayISO()
  return history.find((day) => day.date < today && day.complete) || null
})

export const makeSelectDayFlow = (date) =>
  createSelector([selectItems], (items) =>
    items
      .filter((item) => item.date === date)
      .sort((a, b) => {
        const statusOrder = { pending: 0, skipped: 1, done: 2 }
        if (statusOrder[a.status] !== statusOrder[b.status]) {
          return statusOrder[a.status] - statusOrder[b.status]
        }
        if (a.important !== b.important) return a.important ? -1 : 1
        const rank = { high: 0, medium: 1, low: 2 }
        return rank[a.priority] - rank[b.priority]
      })
  )
