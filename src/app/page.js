'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'

export default function RootPage() {
  const router = useRouter()
  const { user, loading } = useSelector(state => state.auth)

  useEffect(() => {
    if (!loading) {
      if (user) router.replace('/home')
      else router.replace('/login')
    }
  }, [user, loading, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-brand">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <span className="text-3xl font-black text-white">S</span>
        </div>
        <div className="flex gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/70 animate-bounce" style={{animationDelay: `${i*0.15}s`}} />
          ))}
        </div>
      </div>
    </div>
  )
}