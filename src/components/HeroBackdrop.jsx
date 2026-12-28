export default function HeroBackdrop({ showCards = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-orb absolute -left-20 -top-24 h-72 w-72 rounded-full bg-indigo-400/35 blur-3xl" />
      <div className="hero-orb-delayed absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl" />
      {showCards && (
        <>
          <div className="hero-float absolute -right-4 top-6 hidden h-36 w-52 rotate-6 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-lg backdrop-blur-md lg:block">
            <div className="flex items-center gap-2">
              <span className="hero-pulse flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/90 text-xs font-bold text-white">
                ✓
              </span>
              <span className="text-xs font-semibold text-white/90">Task complete</span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded-full bg-white/20">
                <div className="hero-progress h-full w-4/5 rounded-full bg-emerald-300" />
              </div>
              <div className="h-2 w-2/3 rounded-full bg-white/25" />
            </div>
          </div>
          <div className="hero-float-delayed absolute bottom-6 left-1/3 hidden h-24 w-44 -rotate-6 rounded-2xl border border-white/20 bg-white/10 p-3.5 shadow-lg backdrop-blur-md xl:block">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-400/90 text-[11px] font-bold text-white">
                ↷
              </span>
              Daily flow
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-white/20">
              <div className="hero-progress h-full w-3/5 rounded-full bg-amber-300" />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
