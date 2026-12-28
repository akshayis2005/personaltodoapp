import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { logout } from '../store/authSlice'

const LINKS = [
  { to: '/', label: 'Today', end: true },
  { to: '/flowchart', label: 'Flowchart' },
  { to: '/history', label: 'History' },
]

export default function Navbar() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)

  return (
    <nav className="mx-auto mb-5 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-3.5 shadow-sm backdrop-blur">
      <NavLink to="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-indigo-700">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm">
          ✓
        </span>
        Day to Day
      </NavLink>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        {user && (
          <div className="ml-1 flex items-center gap-3 border-l border-slate-200 pl-4">
            <span className="hidden text-sm font-medium text-slate-600 sm:inline">
              {user.name || user.email}
            </span>
            <button
              type="button"
              onClick={() => dispatch(logout())}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
