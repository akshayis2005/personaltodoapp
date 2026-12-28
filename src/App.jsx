import { useSelector } from 'react-redux'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import AuthPage from './pages/AuthPage'
import TodayPage from './pages/TodayPage'
import FlowchartPage from './pages/FlowchartPage'
import HistoryPage from './pages/HistoryPage'

function RequireAuth() {
  const user = useSelector((state) => state.auth.user)
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}

function AppShell() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0e7ff_0%,#f1f5f9_45%,#f8fafc_100%)] px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
        <Outlet />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/" element={<TodayPage />} />
            <Route path="/flowchart" element={<FlowchartPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
