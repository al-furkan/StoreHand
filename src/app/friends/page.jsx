'use client'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Users, UserPlus, UserCheck, BadgeCheck, Search, MapPin } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'
import { fetchMe } from '@/redux/authSlice'

const TABS = ['Suggestions', 'Friends', 'Requests', 'Following']

const DEMO_PEOPLE = [
  { _id: '1', name: 'Rahim Ahmed', username: 'rahimahmed', avatar: 'https://i.pravatar.cc/64?img=1', location: 'Dhaka', followers: 234, isVerified: false, mutualFriends: 5 },
  { _id: '2', name: 'Nadia Islam', username: 'nadiaislam', avatar: 'https://i.pravatar.cc/64?img=2', location: 'Chittagong', followers: 1240, isVerified: true, mutualFriends: 3 },
  { _id: '3', name: 'Karim Hossain', username: 'karimhossain', avatar: 'https://i.pravatar.cc/64?img=3', location: 'Sylhet', followers: 89, isVerified: false, mutualFriends: 8 },
  { _id: '4', name: 'Sara Khan', username: 'sarakhan', avatar: 'https://i.pravatar.cc/64?img=4', location: 'Rajshahi', followers: 567, isVerified: false, mutualFriends: 2 },
  { _id: '5', name: 'Rafi Uddin', username: 'rafiuddin', avatar: 'https://i.pravatar.cc/64?img=5', location: 'Khulna', followers: 345, isVerified: true, mutualFriends: 6 },
  { _id: '6', name: 'Lima Begum', username: 'limabegum', avatar: 'https://i.pravatar.cc/64?img=6', location: 'Jessore', followers: 123, isVerified: false, mutualFriends: 1 },
  { _id: '7', name: 'Arif Hasan', username: 'arifhasan', avatar: 'https://i.pravatar.cc/64?img=7', location: 'Dhaka', followers: 2100, isVerified: true, mutualFriends: 9 },
  { _id: '8', name: 'Fatema Akter', username: 'fatemaakter', avatar: 'https://i.pravatar.cc/64?img=8', location: 'Comilla', followers: 456, isVerified: false, mutualFriends: 4 },
]

export default function FriendsPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [activeTab, setActiveTab] = useState('Suggestions')
  const [following, setFollowing] = useState(new Set())
  const [search, setSearch] = useState('')

  useEffect(() => { dispatch(fetchMe()) }, [dispatch])

  const handleFollow = async (userId) => {
    try {
      const token = localStorage.getItem('sh_token')
      await axios.post('/api/follow', { targetId: userId }, { headers: { Authorization: `Bearer ${token}` } })
      setFollowing(prev => {
        const next = new Set(prev)
        next.has(userId) ? next.delete(userId) : next.add(userId)
        return next
      })
      toast.success(following.has(userId) ? 'Unfollowed' : 'Following!')
    } catch { toast.error('Action failed') }
  }

  const filtered = DEMO_PEOPLE.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.username.toLowerCase().includes(search.toLowerCase()) ||
    p.location?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        <div className="flex gap-6">
          <Sidebar />
          <main className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-6 h-6 text-brand-600" />
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">{t('friends')}</h1>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
              {TABS.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === tab
                      ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative mb-5 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search people..." className="input-field pl-10 h-10" />
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map(person => (
                <div key={person._id} className="card p-4 text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex justify-center mb-3">
                    <div className="relative">
                      <Link href={`/profile/${person._id}`}>
                        <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-brand-200 dark:ring-brand-800 mx-auto">
                          <Image src={person.avatar} alt={person.name} width={64} height={64} className="object-cover w-full h-full" />
                        </div>
                      </Link>
                      {person.isVerified && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-brand-600 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                          <BadgeCheck className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>

                  <Link href={`/profile/${person._id}`} className="font-bold text-slate-800 dark:text-white hover:text-brand-600 transition-colors text-sm">
                    {person.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">@{person.username}</p>
                  {person.location && (
                    <p className="flex items-center justify-center gap-1 text-xs text-slate-400 mt-1">
                      <MapPin className="w-3 h-3" />{person.location}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 mt-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{person.followers}</span> followers
                    {person.mutualFriends > 0 && <span className="ml-2 text-brand-600 font-medium">· {person.mutualFriends} mutual</span>}
                  </p>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleFollow(person._id)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                        following.has(person._id)
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                          : 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand'
                      }`}>
                      {following.has(person._id) ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                      {following.has(person._id) ? 'Following' : t('follow')}
                    </button>
                    <Link href={`/messages?userId=${person._id}`}
                      className="px-3 py-2 btn-secondary rounded-xl text-sm">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}