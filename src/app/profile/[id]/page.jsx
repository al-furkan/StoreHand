'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  BadgeCheck, MapPin, Link as LinkIcon, Calendar,
  Grid3X3, FileText, Image as ImageIcon, UserPlus,
  UserCheck, MessageCircle, Edit3, Camera, Users
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import PostCard from '@/components/post/PostCard'
import Loader from '@/components/ui/Loader'
import { fetchPosts } from '@/redux/postSlice'
import { format } from 'date-fns'

export default function ProfilePage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const router = useRouter()
  const { user: me } = useSelector(state => state.auth)
  const { posts, loading: postsLoading } = useSelector(state => state.posts)

  const [profileUser, setProfileUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFollowing, setIsFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState('posts')
  const [followersCount, setFollowersCount] = useState(0)

  const isMe = me?._id === id

  useEffect(() => {
    if (!id) return
    const token = localStorage.getItem('sh_token')
    axios.get(`/api/users/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => {
        setProfileUser(r.data.user)
        setFollowersCount(r.data.user.followers?.length || 0)
        setIsFollowing(r.data.user.followers?.some(f => f._id === me?._id || f === me?._id))
        setLoading(false)
      })
      .catch(() => { setLoading(false); toast.error('Failed to load profile') })
  }, [id, me])

  useEffect(() => {
    if (id) dispatch(fetchPosts({ userId: id, page: 1, limit: 12 }))
  }, [id, dispatch])

  const handleFollow = async () => {
    try {
      const token = localStorage.getItem('sh_token')
      const r = await axios.post('/api/follow', { targetId: id }, { headers: { Authorization: `Bearer ${token}` } })
      setIsFollowing(r.data.isFollowing)
      setFollowersCount(r.data.followersCount)
    } catch { toast.error('Action failed') }
  }

  if (loading) return <><Navbar /><Loader fullscreen /></>

  const tabs = [
    { key: 'posts', icon: FileText, label: t('posts') },
    { key: 'photos', icon: ImageIcon, label: t('photos') },
    { key: 'about', icon: Grid3X3, label: t('about') },
  ]

  const photoPosts = posts.filter(p => p.images?.length > 0)

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 pt-20 pb-12">

        {/* Cover */}
        <div className="card overflow-hidden mb-4">
          <div className="relative h-48 sm:h-64 bg-gradient-brand">
            {profileUser?.cover && (
              <Image src={profileUser.cover} alt="Cover" fill className="object-cover" />
            )}
            {isMe && (
              <button className="absolute bottom-3 right-3 flex items-center gap-2 px-3 py-1.5 bg-black/40 text-white text-sm rounded-xl hover:bg-black/60 transition-colors backdrop-blur-sm">
                <Camera className="w-4 h-4" /> Edit Cover
              </button>
            )}
          </div>

          <div className="px-6 pb-5">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 sm:-mt-14">
              {/* Avatar */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden ring-4 ring-white dark:ring-slate-900 shadow-xl">
                  {profileUser?.avatar ? (
                    <Image src={profileUser.avatar} alt={profileUser.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-black text-3xl">
                      {profileUser?.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                {isMe && (
                  <button className="absolute bottom-0.5 right-0.5 w-7 h-7 bg-brand-600 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 hover:bg-brand-700 transition-colors">
                    <Camera className="w-3.5 h-3.5 text-white" />
                  </button>
                )}
                {profileUser?.isOnline && (
                  <div className="absolute bottom-1 left-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 sm:mb-1">
                {isMe ? (
                  <Link href="/settings" className="btn-secondary flex items-center gap-2 text-sm">
                    <Edit3 className="w-4 h-4" /> {t('editProfile')}
                  </Link>
                ) : (
                  <>
                    <button onClick={handleFollow}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        isFollowing
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-50 hover:text-red-600'
                          : 'btn-primary'
                      }`}>
                      {isFollowing ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                      {isFollowing ? t('following') : t('follow')}
                    </button>
                    <Link href={`/messages?userId=${id}`} className="btn-secondary flex items-center gap-2 text-sm">
                      <MessageCircle className="w-4 h-4" /> {t('message')}
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="mt-3">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-black text-slate-900 dark:text-white">{profileUser?.name}</h1>
                {profileUser?.isVerified && <BadgeCheck className="w-5 h-5 text-brand-500 fill-brand-100" />}
              </div>
              <p className="text-slate-500 text-sm">@{profileUser?.username}</p>
              {profileUser?.bio && (
                <p className="mt-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{profileUser.bio}</p>
              )}

              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-sm text-slate-500">
                {profileUser?.location && (
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" />{profileUser.location}</span>
                )}
                {profileUser?.website && (
                  <a href={profileUser.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-brand-600 hover:underline">
                    <LinkIcon className="w-4 h-4" />{profileUser.website.replace(/^https?:\/\//, '')}
                  </a>
                )}
                {profileUser?.createdAt && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />Joined {format(new Date(profileUser.createdAt), 'MMMM yyyy')}
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="flex gap-6 mt-4">
                {[
                  { label: t('posts'), value: posts.length },
                  { label: t('followers'), value: followersCount, key: 'followers' },
                  { label: t('following'), value: profileUser?.following?.length || 0, key: 'following' },
                  { label: t('friends'), value: profileUser?.friends?.length || 0 },
                ].map(stat => (
                  <button key={stat.label} onClick={() => stat.key && setActiveTab(stat.key)}
                    className="text-center group">
                    <p className="text-lg font-black text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.label}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-t border-slate-100 dark:border-slate-800 px-6">
            {tabs.map(({ key, icon: Icon, label }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === key
                    ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}>
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {postsLoading ? <Loader /> : posts.length === 0 ? (
              <div className="card p-10 text-center text-slate-500">{t('noPostsYet')}</div>
            ) : posts.map(post => <PostCard key={post._id} post={post} />)}
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="card p-4">
            <div className="grid grid-cols-3 gap-2">
              {photoPosts.flatMap(p => p.images).map((img, i) => (
                <div key={i} className="aspect-square relative rounded-xl overflow-hidden group cursor-pointer">
                  <Image src={img} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              ))}
              {photoPosts.length === 0 && <p className="col-span-3 text-center py-8 text-slate-500 text-sm">No photos yet</p>}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="card p-6 space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-white">{t('about')} {profileUser?.name}</h3>
            <div className="space-y-3 text-sm">
              {profileUser?.bio && <div><span className="font-semibold text-slate-600 dark:text-slate-400">Bio: </span><span className="text-slate-700 dark:text-slate-300">{profileUser.bio}</span></div>}
              {profileUser?.location && <div><span className="font-semibold text-slate-600 dark:text-slate-400">Location: </span><span className="text-slate-700 dark:text-slate-300">{profileUser.location}</span></div>}
              {profileUser?.website && <div><span className="font-semibold text-slate-600 dark:text-slate-400">Website: </span><a href={profileUser.website} className="text-brand-600 hover:underline" target="_blank" rel="noreferrer">{profileUser.website}</a></div>}
              <div><span className="font-semibold text-slate-600 dark:text-slate-400">Joined: </span><span className="text-slate-700 dark:text-slate-300">{profileUser?.createdAt ? format(new Date(profileUser.createdAt), 'PPP') : ''}</span></div>
            </div>
          </div>
        )}

        {activeTab === 'followers' && (
          <div className="card p-4 space-y-3">
            <h3 className="font-bold text-slate-800 dark:text-white px-2">{t('followers')} ({followersCount})</h3>
            {profileUser?.followers?.map(follower => (
              <UserListItem key={follower._id} user={follower} me={me} />
            ))}
          </div>
        )}

        {activeTab === 'following' && (
          <div className="card p-4 space-y-3">
            <h3 className="font-bold text-slate-800 dark:text-white px-2">{t('following')} ({profileUser?.following?.length || 0})</h3>
            {profileUser?.following?.map(followed => (
              <UserListItem key={followed._id} user={followed} me={me} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function UserListItem({ user, me }) {
  return (
    <Link href={`/profile/${user._id}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
      <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
        {user.avatar ? (
          <Image src={user.avatar} alt={user.name} width={44} height={44} className="object-cover w-full h-full" />
        ) : (
          <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold">
            {user.name?.[0]?.toUpperCase()}
          </div>
        )}
      </div>
      <div>
        <div className="flex items-center gap-1">
          <span className="font-semibold text-sm text-slate-800 dark:text-white">{user.name}</span>
          {user.isVerified && <BadgeCheck className="w-4 h-4 text-brand-500" />}
        </div>
        <p className="text-xs text-slate-500">@{user.username}</p>
      </div>
    </Link>
  )
}