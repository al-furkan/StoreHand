'use client'
import { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import { Image as ImageIcon, Video, Smile, MapPin, X, Send, Loader2 } from 'lucide-react'
import { createPost } from '@/redux/postSlice'
import toast from 'react-hot-toast'

const FEELINGS = ['😊 Happy', '😢 Sad', '😍 Loved', '🎉 Excited', '😎 Cool', '🥳 Celebrating', '😤 Frustrated', '🤔 Thoughtful']

export default function CreatePost() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const [content, setContent] = useState('')
  const [images, setImages] = useState([])
  const [showFeelings, setShowFeelings] = useState(false)
  const [feeling, setFeeling] = useState('')
  const [loading, setLoading] = useState(false)
  const fileRef = useRef()

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImages(prev => [...prev, { preview: reader.result, file }])
      }
      reader.readAsDataURL(file)
    })
  }

  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) return
    setLoading(true)
    try {
      await dispatch(createPost({
        content,
        images: images.map(i => i.preview),
        feeling,
      })).unwrap()
      setContent('')
      setImages([])
      setFeeling('')
      toast.success('Post shared!')
    } catch (err) {
      toast.error(err || 'Failed to post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card p-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
          {user?.avatar ? (
            <Image src={user.avatar} alt={user.name} width={40} height={40} className="object-cover w-full h-full" />
          ) : (
            <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
          )}
        </div>
        <div className="flex-1">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder={t('whatsOnYourMind') + ', ' + user?.name?.split(' ')[0] + '?'}
            className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 resize-none border border-transparent focus:border-brand-500/30 transition-all"
            rows={3}
          />

          {feeling && (
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Feeling: </span>
              <span className="px-2 py-1 bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 rounded-lg text-sm font-medium">{feeling}</span>
              <button onClick={() => setFeeling('')} className="text-slate-400 hover:text-slate-600"><X className="w-3.5 h-3.5" /></button>
            </div>
          )}

          {images.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                  <Image src={img.preview} alt="" fill className="object-cover" />
                  <button
                    onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/30 font-medium transition-colors">
            <ImageIcon className="w-4 h-4" /> {t('photo')}
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImageChange} />

          <button onClick={() => setShowFeelings(!showFeelings)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-yellow-600 dark:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-950/30 font-medium transition-colors">
            <Smile className="w-4 h-4" /> {t('feeling')}
          </button>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || (!content.trim() && images.length === 0)}
          className="btn-primary flex items-center gap-2 text-sm px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          {t('post')}
        </button>
      </div>

      {showFeelings && (
        <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">How are you feeling?</p>
          <div className="flex flex-wrap gap-2">
            {FEELINGS.map(f => (
              <button key={f} onClick={() => { setFeeling(f); setShowFeelings(false) }}
                className="px-3 py-1.5 text-sm rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-brand-400 hover:text-brand-600 transition-all">
                {f}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}