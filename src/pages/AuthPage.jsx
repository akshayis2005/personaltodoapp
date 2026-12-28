import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { clearAuthError, login, register } from '../store/authSlice'
import { btnPrimary, inputClass } from '../ui'
import HeroBackdrop from '../components/HeroBackdrop'

export default function AuthPage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const error = useSelector((state) => state.auth.error)
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    dispatch(clearAuthError())
  }, [dispatch, mode])

  if (user) return <Navigate to="/" replace />

  function handleSubmit(e) {
    e.preventDefault()
    if (mode === 'register') {
      dispatch(register({ name, email, password }))
    } else {
      dispatch(login({ email, password }))
    }
  }

  const canSubmit =
    email.trim() && password.trim() && (mode === 'login' || name.trim())

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0e7ff_0%,#f1f5f9_45%,#f8fafc_100%)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.10)] md:grid-cols-2">
          <div className="hero-surface relative overflow-hidden bg-[linear-gradient(120deg,#4338ca_0%,#4f46e5_35%,#1d4ed8_65%,#312e81_100%)] p-8 text-white sm:p-12">
            <HeroBackdrop />
            <div className="relative z-10">
              <div className="hero-rise flex items-center gap-3">
                <span className="hero-pulse flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-lg font-bold">
                  ✓
                </span>
                <span className="text-xl font-bold tracking-tight">Day to Day</span>
              </div>
              <h1 className="hero-rise hero-rise-delay-1 mt-10 text-3xl font-bold leading-tight sm:text-4xl">
                Plan your day.
                <br />
                Follow through.
              </h1>
              <p className="hero-rise hero-rise-delay-2 mt-4 max-w-md text-sm leading-6 text-indigo-100 sm:text-base">
                Organize tasks, track what you finish, skip what you can&apos;t, and see
                your daily flow in one place.
              </p>
              <ul className="hero-rise hero-rise-delay-3 mt-8 space-y-3 text-sm text-indigo-50">
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">✓</span>
                  Daily task planning with priorities
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">✓</span>
                  Flowchart view of done, skipped &amp; pending
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">✓</span>
                  History to review your progress day by day
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-center p-8 sm:p-12">
            <div className="mx-auto w-full max-w-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {mode === 'login' ? 'Welcome back' : 'Get started'}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                {mode === 'login' ? 'Log in to your account' : 'Create your account'}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {mode === 'login'
                  ? 'Enter your details to access your tasks.'
                  : 'Register once, then log in to manage your day.'}
              </p>

              <div className="mt-6 inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    mode === 'login'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    mode === 'register'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Register
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {mode === 'register' && (
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-700">Full name</span>
                    <input
                      className={`${inputClass} w-full`}
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </label>
                )}
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
                  <input
                    className={`${inputClass} w-full`}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
                  <input
                    className={`${inputClass} w-full`}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  />
                </label>

                {error && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className={`${btnPrimary} w-full py-3`} disabled={!canSubmit}>
                  {mode === 'login' ? 'Log in' : 'Create account'}
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-slate-500">
                {mode === 'login' ? (
                  <>
                    New here?{' '}
                    <button
                      type="button"
                      className="font-semibold text-indigo-600 hover:text-indigo-700"
                      onClick={() => setMode('register')}
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      className="font-semibold text-indigo-600 hover:text-indigo-700"
                      onClick={() => setMode('login')}
                    >
                      Log in
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
