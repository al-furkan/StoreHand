'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useTheme } from 'next-themes'
import {
  Home, Store, MessageCircle, Bell, User, Search,
  Sun, Moon, LogOut, Settings, Menu, X, ChevronDown
} from 'lucide-react'
import { logoutUser } from '@/redux/authSlice'
import { fetchNotifications } from '@/redux/notificationSlice'
import LanguageSwitcher from '../ui/LanguageSwitcher'

export default function Navbar() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { user } = useSelector(state => state.auth)
  const { unreadCount } = useSelector(state => state.notifications)
  const [search, setSearch] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => {
    if (user) dispatch(fetchNotifications())
  }, [user, dispatch])

  const handleLogout = async () => {
    await dispatch(logoutUser())
    router.push('/login')
  }

  const navLinks = [
    { href: '/home', icon: Home, label: t('home') },
    { href: '/store', icon: Store, label: t('store') },
    { href: '/messages', icon: MessageCircle, label: t('messages') },
    { href: '/notifications', icon: Bell, label: t('notifications'), badge: unreadCount },
  ]

  if (!user) return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20 dark:border-slate-800/60 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/home" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
            <span className="text-white font-black text-lg">S</span>
          </div>
          <span className="hidden sm:block font-black text-xl text-slate-800 dark:text-white tracking-tight">
            Store<span className="text-brand-600">Hand</span>
          </span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-sm hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('search') + '...'}
              className="input-field pl-10 h-10 text-sm"
              onKeyDown={e => e.key === 'Enter' && search && router.push(`/search?q=${search}`)}
            />
          </div>
        </div>

        {/* Nav Icons */}
        <div className="flex items-center gap-1">
          {navLinks.map(({ href, icon: Icon, label, badge }) => (
            <Link
              key={href}
              href={href}
              className={`relative p-2.5 rounded-xl transition-all duration-200 ${
                pathname === href || pathname.startsWith(href + '/')
                  ? 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
              title={label}
            >
              <Icon className="w-5 h-5" />
              {badge > 0 && (
                <span className="absolute -top-0.5 -right-0.5 badge">
                  {badge > 9 ? '9+' : badge}
                </span>
              )}
            </Link>
          ))}

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}

          <LanguageSwitcher />

          {/* User Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-brand-200 dark:ring-brand-800">
                {user.avatar ? (
                  <Image src={user.avatar} alt={user.name} width={32} height={32} className="object-cover w-full h-full" />
                ) : (
                  <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold text-sm">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                )}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-12 w-52 card py-1 z-50 animate-fade-up">
                <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                  <p className="font-semibold text-sm text-slate-800 dark:text-white truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">@{user.username}</p>
                </div>
                <Link href={`/profile/${user._id}`} onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <User className="w-4 h-4" /> {t('profile')}
                </Link>
                <Link href="/settings" onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <Settings className="w-4 h-4" /> {t('settings')}
                </Link>
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                  <LogOut className="w-4 h-4" /> {t('logout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDropdown && <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />}
    </nav>
  )
}