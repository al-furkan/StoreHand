'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import { Home, Store, MessageCircle, Bell, User, Users, Bookmark, TrendingUp, Settings } from 'lucide-react'

export default function Sidebar() {
  const { t } = useTranslation()
  const pathname = usePathname()
  const { user } = useSelector(state => state.auth)
  const { unreadCount } = useSelector(state => state.notifications)

  const links = [
    { href: '/home', icon: Home, label: t('home') },
    { href: `/profile/${user?._id}`, icon: User, label: t('profile') },
    { href: '/store', icon: Store, label: t('store') },
    { href: '/messages', icon: MessageCircle, label: t('messages') },
    { href: '/notifications', icon: Bell, label: t('notifications'), badge: unreadCount },
    { href: '/friends', icon: Users, label: t('friends') },
    { href: '/saved', icon: Bookmark, label: 'Saved' },
    { href: '/settings', icon: Settings, label: t('settings') },
  ]

  if (!user) return null

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-16 pt-4 pb-6 px-3 overflow-y-auto">
      {/* Profile Quick */}
      <Link href={`/profile/${user._id}`} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all mb-2 group">
        <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-brand-200 dark:ring-brand-800 flex-shrink-0">
          {user.avatar ? (
            <Image src={user.avatar} alt={user.name} width={48} height={48} className="object-cover w-full h-full" />
          ) : (
            <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold text-lg">
              {user.name?.[0]?.toUpperCase()}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 dark:text-white text-sm truncate group-hover:text-brand-600 transition-colors">{user.name}</p>
          <p className="text-xs text-slate-500 truncate">@{user.username}</p>
        </div>
      </Link>

      <div className="w-full h-px bg-slate-200 dark:bg-slate-700 my-2" />

      {/* Nav Links */}
      <nav className="flex flex-col gap-0.5 flex-1">
        {links.map(({ href, icon: Icon, label, badge }) => {
          const isActive = pathname === href || (href !== '/home' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`nav-item ${isActive ? 'nav-item-active' : ''} relative`}
            >
              <div className="relative">
                <Icon className="w-5 h-5 flex-shrink-0" />
                {badge > 0 && <span className="absolute -top-1.5 -right-1.5 badge">{badge > 9 ? '9+' : badge}</span>}
              </div>
              <span className="text-sm">{label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />}
            </Link>
          )
        })}
      </nav>

      {/* Stats */}
      <div className="mt-4 p-3 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100/50 dark:from-brand-950/30 dark:to-brand-900/20 border border-brand-100 dark:border-brand-900/30">
        <p className="text-xs font-semibold text-brand-700 dark:text-brand-400 mb-2">Your Stats</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-base font-bold text-slate-800 dark:text-white">{user.followers?.length || 0}</p>
            <p className="text-[10px] text-slate-500">{t('followers')}</p>
          </div>
          <div>
            <p className="text-base font-bold text-slate-800 dark:text-white">{user.following?.length || 0}</p>
            <p className="text-[10px] text-slate-500">{t('following')}</p>
          </div>
          <div>
            <p className="text-base font-bold text-slate-800 dark:text-white">{user.friends?.length || 0}</p>
            <p className="text-[10px] text-slate-500">{t('friends')}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}