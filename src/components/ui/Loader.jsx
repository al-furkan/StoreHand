'use client'

export default function Loader({ fullscreen = false }) {
  if (fullscreen) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface-secondary dark:bg-slate-950 gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-brand-lg">
          <span className="text-white font-black text-2xl">S</span>
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-brand-500 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="flex justify-center py-8">
      <div className="flex gap-1.5">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}