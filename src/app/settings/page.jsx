'use client'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Camera, Loader2, User, Lock, Globe, Bell, Palette, Shield, ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'
import { fetchMe, updateUserProfile } from '@/redux/authSlice'
import { useTheme } from 'next-themes'

const SECTIONS = [
  { id: 'profile', icon: User, label: 'Profile Information' },
  { id: 'password', icon: Lock, label: 'Change Password' },
  { id: 'language', icon: Globe, label: 'Language & Region' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'appearance', icon: Palette, label: 'Appearance' },
  { id: 'privacy', icon: Shield, label: 'Privacy & Security' },
]

export default function SettingsPage() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const { theme, setTheme } = useTheme()
  const [active, setActive] = useState('profile')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', bio: '', website: '', location: '', avatar: '' })

  useEffect(() => { dispatch(fetchMe()) }, [dispatch])
  useEffect(() => {
    if (user) setForm({ name: user.name || '', bio: user.bio || '', website: user.website || '', location: user.location || '', avatar: user.avatar || '' })
  }, [user])

  const handleSave = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('sh_token')
      const r = await axios.put(`/api/users/${user._id}`, form, { headers: { Authorization: `Bearer ${token}` } })
      dispatch(updateUserProfile(r.data.user))
      toast.success('Profile updated!')
    } catch { toast.error('Failed to update') } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        <div className="flex gap-6">
          <Sidebar />

          <main className="flex-1">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-6">{t('settings')}</h1>

            <div className="flex gap-6 flex-col lg:flex-row">
              {/* Settings Nav */}
              <div className="lg:w-56 flex-shrink-0">
                <div className="card p-2 space-y-0.5">
                  {SECTIONS.map(({ id, icon: Icon, label }) => (
                    <button key={id} onClick={() => setActive(id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        active === id
                          ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}>
                      <Icon className="w-4 h-4" />
                      <span className="flex-1 text-left">{label}</span>
                      <ChevronRight className="w-4 h-4 opacity-40" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 card p-6">
                {active === 'profile' && (
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Profile Information</h2>

                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full overflow-hidden">
                          {form.avatar ? (
                            <Image src={form.avatar} alt="avatar" width={80} height={80} className="object-cover w-full h-full" />
                          ) : (
                            <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-black text-2xl">
                              {user?.name?.[0]?.toUpperCase()}
                            </div>
                          )}
                        </div>
                        <button className="absolute bottom-0 right-0 w-7 h-7 bg-brand-600 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                          <Camera className="w-3.5 h-3.5 text-white" />
                        </button>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-white">{user?.name}</p>
                        <p className="text-sm text-slate-500">@{user?.username}</p>
                        <button className="text-xs text-brand-600 hover:underline mt-0.5">Change avatar</button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('fullName')}</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('username')}</label>
                        <input value={user?.username} readOnly className="input-field opacity-60 cursor-not-allowed" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('bio')}</label>
                      <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
                        className="input-field resize-none" rows={3} maxLength={200} placeholder="Tell people about yourself..." />
                      <p className="text-xs text-slate-400 mt-1 text-right">{form.bio.length}/200</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('website')}</label>
                        <input value={form.website} onChange={e => setForm({ ...form, website: e.target.value })}
                          className="input-field" placeholder="https://yourwebsite.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('location')}</label>
                        <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                          className="input-field" placeholder="e.g. Dhaka, Bangladesh" />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button onClick={handleSave} disabled={loading} className="btn-primary flex items-center gap-2">
                        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {active === 'language' && (
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Language & Region</h2>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Display Language</label>
                      <div className="space-y-2">
                        {[{ code: 'en', label: 'English', flag: '🇬🇧' }, { code: 'bn', label: 'বাংলা (Bengali)', flag: '🇧🇩' }].map(lang => (
                          <label key={lang.code} className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                            i18n.language === lang.code ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}>
                            <input type="radio" name="language" value={lang.code} checked={i18n.language === lang.code}
                              onChange={() => i18n.changeLanguage(lang.code)} className="accent-brand-600" />
                            <span className="text-xl">{lang.flag}</span>
                            <span className="font-medium text-slate-800 dark:text-white">{lang.label}</span>
                            {i18n.language === lang.code && <span className="ml-auto text-xs font-semibold text-brand-600 bg-brand-100 dark:bg-brand-900/30 px-2 py-0.5 rounded-lg">Active</span>}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {active === 'appearance' && (
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Appearance</h2>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Theme</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[{ value: 'light', label: 'Light', emoji: '☀️' }, { value: 'dark', label: 'Dark', emoji: '🌙' }, { value: 'system', label: 'System', emoji: '💻' }].map(t => (
                          <button key={t.value} onClick={() => setTheme(t.value)}
                            className={`p-4 rounded-2xl border-2 text-center transition-all ${
                              theme === t.value ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                            }`}>
                            <div className="text-2xl mb-1.5">{t.emoji}</div>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.label}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {active === 'privacy' && (
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Privacy & Security</h2>
                    <div className="space-y-4">
                      {[
                        { label: 'Public Profile', desc: 'Anyone can see your profile', default: true },
                        { label: 'Show Online Status', desc: 'Others can see when you\'re online', default: true },
                        { label: 'Allow Friend Requests', desc: 'Anyone can send you friend requests', default: true },
                        { label: 'Show in Search', desc: 'Your profile appears in search results', default: true },
                        { label: 'Two-Factor Authentication', desc: 'Add extra security to your account', default: false },
                      ].map((setting, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                          <div>
                            <p className="font-semibold text-sm text-slate-800 dark:text-white">{setting.label}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{setting.desc}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked={setting.default} className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-300 dark:bg-slate-600 peer-checked:bg-brand-600 rounded-full transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {active === 'notifications' && (
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Notification Preferences</h2>
                    <div className="space-y-3">
                      {[
                        { label: 'Likes on your posts', default: true },
                        { label: 'Comments on your posts', default: true },
                        { label: 'New followers', default: true },
                        { label: 'Friend requests', default: true },
                        { label: 'Messages', default: true },
                        { label: 'Product purchases', default: true },
                        { label: 'Mentions', default: false },
                        { label: 'Story views', default: false },
                      ].map((n, i) => (
                        <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{n.label}</p>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked={n.default} className="sr-only peer" />
                            <div className="w-10 h-5 bg-slate-300 dark:bg-slate-600 peer-checked:bg-brand-600 rounded-full transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {active === 'password' && (
                  <div className="space-y-5">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Change Password</h2>
                    <div className="space-y-4 max-w-sm">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Current Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">New Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Confirm New Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" />
                      </div>
                      <button className="btn-primary">Update Password</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}