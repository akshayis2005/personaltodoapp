import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import TodayPage from './pages/TodayPage'
import FlowchartPage from './pages/FlowchartPage'
import HistoryPage from './pages/HistoryPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0e7ff_0%,#f1f5f9_45%,#f8fafc_100%)] px-3 py-6 sm:px-6 sm:py-10">
        <Navbar />
        <main className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
          <Routes>
            <Route path="/" element={<TodayPage />} />
            <Route path="/flowchart" element={<FlowchartPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
