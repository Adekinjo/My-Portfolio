function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950">
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Booting Portfolio</p>
        <div className="mt-3 h-1 w-52 overflow-hidden rounded-full bg-slate-800">
          <span className="loading-bar block h-full bg-gradient-to-r from-cyan-300 to-emerald-300" />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
