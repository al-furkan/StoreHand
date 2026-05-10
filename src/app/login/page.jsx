'use client'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { Eye, EyeOff, Loader2, Mail, Lock } from 'lucide-react'
import { loginUser, clearError } from '@/redux/authSlice'
import toast from 'react-hot-toast'
import '@/lib/i18n'

export default function LoginPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, error, user } = useSelector(state => state.auth)
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { if (user) router.replace('/home') }, [user, router])
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()) } }, [error, dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) { toast.error('Please fill all fields'); return }
    await dispatch(loginUser(form))
  }

  return (
    <div className="min-h-screen bg-mesh-light dark:bg-gradient-dark flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-brand p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <span className="text-2xl font-black">S</span>
            </div>
            <span className="text-2xl font-black tracking-tight">StoreHand</span>
          </div>
          <p className="text-white/70 text-sm">Connect, Share & Shop</p>
        </div>

        <div className="relative space-y-6">
          <h2 className="text-4xl font-black leading-tight">
            Your social world<br />& marketplace<br />
            <span className="text-white/70">in one place.</span>
          </h2>
          <div className="space-y-3">
            {['Connect with friends & family', 'Share stories and moments', 'Buy & sell in the marketplace'].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">{i + 1}</div>
                <span className="text-white/90 text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative text-white/50 text-xs">© 2025 StoreHand</div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand">
              <span className="text-white font-black text-lg">S</span>
            </div>
            <span className="font-black text-2xl text-slate-800 dark:text-white">Store<span className="text-brand-600">Hand</span></span>
          </div>

          <div className="card p-8">
            <div className="mb-8">
              <h1 className="text-2xl font-black text-slate-800 dark:text-white">{t('loginToAccount')}</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Welcome back! Please enter your details.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('emailAddress')}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{t('password')}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="input-field pl-10 pr-10"
                    required
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-600 accent-brand-600" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{t('rememberMe')}</span>
                </label>
                <Link href="/forgot-password" className="text-sm text-brand-600 hover:underline font-medium">
                  {t('forgotPassword')}
                </Link>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {t('signIn')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('dontHaveAccount')}{' '}
                <Link href="/register" className="text-brand-600 font-semibold hover:underline">{t('signUp')}</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}