import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Today', end: true },
  { to: '/flowchart', label: 'Flowchart' },
  { to: '/history', label: 'History' },
]

export default function Navbar() {
  return (
    <nav className="mx-auto mb-4 flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
      <NavLink to="/" className="flex items-center gap-2 text-base font-bold tracking-tight text-indigo-700">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
          ✓
        </span>
        Day to Day
      </NavLink>
      <div className="flex items-center gap-1.5">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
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
    </nav>
  )
}
