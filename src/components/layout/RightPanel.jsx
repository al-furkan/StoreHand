'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { BadgeCheck, TrendingUp, UserPlus, Loader2 } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

const TRENDING = [
  { tag: '#TechBangladesh', posts: '12.4K' },
  { tag: '#StoreHandDeals', posts: '8.2K' },
  { tag: '#DhakaLife', posts: '6.1K' },
  { tag: '#ShopLocal', posts: '4.9K' },
  { tag: '#EidSale', posts: '3.7K' },
]

export default function RightPanel() {
  const { t } = useTranslation()
  const { user } = useSelector(state => state.auth)
  const [suggestions, setSuggestions] = useState([])
  const [following, setFollowing] = useState(new Set())

  useEffect(() => {
    if (!user) return
    const token = localStorage.getItem('sh_token')
    axios.get('/api/users?limit=5', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setSuggestions(r.data.users || []))
      .catch(() => {})
  }, [user])

  const handleFollow = async (targetId) => {
    try {
      const token = localStorage.getItem('sh_token')
      await axios.post('/api/follow', { targetId }, { headers: { Authorization: `Bearer ${token}` } })
      setFollowing(prev => {
        const next = new Set(prev)
        next.has(targetId) ? next.delete(targetId) : next.add(targetId)
        return next
      })
    } catch {
      toast.error('Failed to follow')
    }
  }

  return (
    <aside className="hidden xl:block w-72 flex-shrink-0">
      <div className="sticky top-20 space-y-4">
        {/* Trending */}
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-brand-600" />
            <h3 className="font-bold text-sm text-slate-800 dark:text-white">{t('trendingNow')}</h3>
          </div>
          <div className="space-y-1">
            {TRENDING.map((item, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors group">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-white group-hover:text-brand-600 transition-colors">{item.tag}</p>
                  <p className="text-xs text-slate-500">{item.posts} posts</p>
                </div>
                <span className="text-xs text-slate-400 font-mono">#{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* People you may know */}
        {suggestions.length > 0 && (
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">{t('peopleYouMayKnow')}</h3>
              <Link href="/friends" className="text-xs text-brand-600 font-semibold hover:underline">{t('viewAll')}</Link>
            </div>
            <div className="space-y-3">
              {suggestions.map(person => (
                <div key={person._id} className="flex items-center gap-3">
                  <Link href={`/profile/${person._id}`} className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      {person.avatar ? (
                        <Image src={person.avatar} alt={person.name} width={40} height={40} className="object-cover w-full h-full" />
                      ) : (
                        <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold text-sm">
                          {person.name?.[0]?.toUpperCase()}
                        </div>
                      )}
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <Link href={`/profile/${person._id}`} className="text-sm font-semibold text-slate-800 dark:text-white truncate hover:text-brand-600 transition-colors">
                        {person.name}
                      </Link>
                      {person.isVerified && <BadgeCheck className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-500 truncate">@{person.username}</p>
                  </div>
                  <button
                    onClick={() => handleFollow(person._id)}
                    className={`flex-shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      following.has(person._id)
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        : 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 hover:bg-brand-100'
                    }`}
                  >
                    {!following.has(person._id) && <UserPlus className="w-3 h-3" />}
                    {following.has(person._id) ? 'Following' : t('follow')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-2 text-xs text-slate-400 leading-relaxed">
          <div className="flex flex-wrap gap-x-2 gap-y-1">
            {['About', 'Help', 'Privacy', 'Terms', 'Advertising', 'Cookies'].map(l => (
              <a key={l} href="#" className="hover:underline hover:text-slate-600">{l}</a>
            ))}
          </div>
          <p className="mt-2">© 2025 StoreHand · Made in Bangladesh 🇧🇩</p>
        </div>
      </div>
    </aside>
  )
}