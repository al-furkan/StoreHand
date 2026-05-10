'use client'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, MessageCircle, UserPlus, UserCheck, Share2, ShoppingBag, Bell, CheckCheck } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'
import Loader from '@/components/ui/Loader'
import { fetchNotifications, markAllRead } from '@/redux/notificationSlice'
import { fetchMe } from '@/redux/authSlice'
import { formatDistanceToNow } from 'date-fns'

const DEMO_NOTIFICATIONS = [
  { _id: '1', type: 'like', sender: { name: 'Rahim Ahmed', avatar: 'https://i.pravatar.cc/64?img=1', username: 'rahimahmed' }, message: 'liked your post', isRead: false, createdAt: new Date(Date.now() - 60000 * 2), link: '/home' },
  { _id: '2', type: 'comment', sender: { name: 'Nadia Islam', avatar: 'https://i.pravatar.cc/64?img=2', username: 'nadiaislam' }, message: 'commented on your post: "Great photo!"', isRead: false, createdAt: new Date(Date.now() - 60000 * 15), link: '/home' },
  { _id: '3', type: 'follow', sender: { name: 'Karim Hossain', avatar: 'https://i.pravatar.cc/64?img=3', username: 'karimhossain' }, message: 'started following you', isRead: true, createdAt: new Date(Date.now() - 60000 * 60), link: '/profile/3' },
  { _id: '4', type: 'friend_request', sender: { name: 'Sara Khan', avatar: 'https://i.pravatar.cc/64?img=4', username: 'sarakhan' }, message: 'sent you a friend request', isRead: false, createdAt: new Date(Date.now() - 60000 * 120), link: '/friends' },
  { _id: '5', type: 'purchase', sender: { name: 'Rafi Uddin', avatar: 'https://i.pravatar.cc/64?img=5', username: 'rafiuddin' }, message: 'purchased your product "Samsung Galaxy"', isRead: true, createdAt: new Date(Date.now() - 60000 * 60 * 5), link: '/store' },
  { _id: '6', type: 'share', sender: { name: 'Lima Begum', avatar: 'https://i.pravatar.cc/64?img=6', username: 'limabegum' }, message: 'shared your post', isRead: true, createdAt: new Date(Date.now() - 60000 * 60 * 24), link: '/home' },
  { _id: '7', type: 'like', sender: { name: 'Arif Hasan', avatar: 'https://i.pravatar.cc/64?img=7', username: 'arifhasan' }, message: 'liked your product "iPhone 15"', isRead: false, createdAt: new Date(Date.now() - 60000 * 60 * 26), link: '/store' },
  { _id: '8', type: 'friend_accept', sender: { name: 'Fatema Akter', avatar: 'https://i.pravatar.cc/64?img=8', username: 'fatemaakter' }, message: 'accepted your friend request', isRead: true, createdAt: new Date(Date.now() - 60000 * 60 * 48), link: '/profile/8' },
]

const typeConfig = {
  like: { icon: Heart, color: 'bg-red-100 dark:bg-red-950/40 text-red-500' },
  comment: { icon: MessageCircle, color: 'bg-brand-100 dark:bg-brand-950/40 text-brand-500' },
  follow: { icon: UserPlus, color: 'bg-green-100 dark:bg-green-950/40 text-green-500' },
  friend_request: { icon: UserPlus, color: 'bg-purple-100 dark:bg-purple-950/40 text-purple-500' },
  friend_accept: { icon: UserCheck, color: 'bg-green-100 dark:bg-green-950/40 text-green-500' },
  share: { icon: Share2, color: 'bg-yellow-100 dark:bg-yellow-950/40 text-yellow-600' },
  purchase: { icon: ShoppingBag, color: 'bg-accent/10 text-accent' },
  message: { icon: MessageCircle, color: 'bg-brand-100 dark:bg-brand-950/40 text-brand-500' },
}

export default function NotificationsPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)

  useEffect(() => { dispatch(fetchMe()) }, [dispatch])

  const notifications = DEMO_NOTIFICATIONS
  const unread = notifications.filter(n => !n.isRead).length

  const handleMarkAllRead = () => dispatch(markAllRead())

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        <div className="flex gap-6">
          <Sidebar />

          <main className="flex-1 max-w-2xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Bell className="w-6 h-6 text-brand-600" /> {t('allNotifications')}
                  {unread > 0 && <span className="badge">{unread}</span>}
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">{notifications.length} total notifications</p>
              </div>
              {unread > 0 && (
                <button onClick={handleMarkAllRead}
                  className="btn-secondary flex items-center gap-2 text-sm">
                  <CheckCheck className="w-4 h-4" /> {t('markAllRead')}
                </button>
              )}
            </div>

            {notifications.length === 0 ? (
              <div className="card p-16 text-center">
                <Bell className="w-14 h-14 text-slate-300 mx-auto mb-4" />
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">{t('noNotifications')}</h3>
                <p className="text-sm text-slate-500">When you get notifications, they'll appear here</p>
              </div>
            ) : (
              <div className="card overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                {notifications.map(notif => {
                  const config = typeConfig[notif.type] || typeConfig.like
                  const Icon = config.icon
                  return (
                    <Link key={notif._id} href={notif.link || '#'}
                      className={`flex items-start gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                        !notif.isRead ? 'bg-brand-50/50 dark:bg-brand-950/10' : ''
                      }`}>

                      {/* Avatar with type icon */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          {notif.sender?.avatar ? (
                            <Image src={notif.sender.avatar} alt={notif.sender.name} width={48} height={48} className="object-cover w-full h-full" />
                          ) : (
                            <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold">
                              {notif.sender?.name?.[0]?.toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 ${config.color}`}>
                          <Icon className="w-3 h-3" />
                        </div>
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-snug">
                          <span className="font-semibold">{notif.sender?.name}</span>{' '}
                          {notif.message}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                        </p>

                        {/* Action buttons for friend requests */}
                        {notif.type === 'friend_request' && !notif.isRead && (
                          <div className="flex gap-2 mt-2">
                            <button className="px-3 py-1.5 bg-brand-600 text-white text-xs font-semibold rounded-lg hover:bg-brand-700 transition-colors">
                              Accept
                            </button>
                            <button className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                              Decline
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Unread indicator */}
                      {!notif.isRead && (
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-500 flex-shrink-0 mt-1.5" />
                      )}
                    </Link>
                  )
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}