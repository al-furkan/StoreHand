'use client'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, Loader2, Mail, Lock, User, AtSign } from 'lucide-react'
import { registerUser, clearError } from '@/redux/authSlice'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, error, user } = useSelector(state => state.auth)
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', confirmPassword: '' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { if (user) router.replace('/home') }, [user, router])
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()) } }, [error, dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return }
    await dispatch(registerUser({ name: form.name, username: form.username, email: form.email, password: form.password }))
  }

  return (
    <div className="min-h-screen bg-mesh-light dark:bg-gradient-dark flex">
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-brand p-12 text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-2xl font-black">S</span>
          </div>
          <span className="text-2xl font-black">StoreHand</span>
        </div>
        <div className="relative">
          <h2 className="text-4xl font-black leading-tight mb-6">
            Join thousands of<br />people connecting<br /><span className="text-white/70">& shopping daily.</span>
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[['10K+', 'Active Users'], ['5K+', 'Products'], ['50K+', 'Posts'], ['99%', 'Satisfaction']].map(([num, label]) => (
              <div key={label} className="bg-white/10 rounded-2xl p-4">
                <p className="text-2xl font-black">{num}</p>
                <p className="text-white/70 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative text-white/50 text-xs">© 2025 StoreHand</div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-md py-6">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
              <span className="text-white font-black text-lg">S</span>
            </div>
            <span className="font-black text-2xl text-slate-800 dark:text-white">Store<span className="text-brand-600">Hand</span></span>
          </div>

          <div className="card p-8">
            <div className="mb-6">
              <h1 className="text-2xl font-black text-slate-800 dark:text-white">{t('createAccount')}</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Start your journey with StoreHand!</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('fullName')}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe" className="input-field pl-10" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('username')}</label>
                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })}
                      placeholder="johndoe" className="input-field pl-10" required />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('emailAddress')}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com" className="input-field pl-10" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('password')}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="Min. 6 characters" className="input-field pl-10 pr-10" required />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('confirmPassword')}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="password" value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="Repeat your password" className="input-field pl-10" required />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {t('signUp')}
              </button>
            </form>

            <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400">
              {t('alreadyHaveAccount')}{' '}
              <Link href="/login" className="text-brand-600 font-semibold hover:underline">{t('signIn')}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}