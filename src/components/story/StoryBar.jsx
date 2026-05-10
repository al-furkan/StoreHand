'use client'
import { useSelector } from 'react-redux'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const DEMO_STORIES = [
  { id: 1, name: 'Rahim', avatar: 'https://i.pravatar.cc/64?img=1', viewed: false },
  { id: 2, name: 'Nadia', avatar: 'https://i.pravatar.cc/64?img=2', viewed: false },
  { id: 3, name: 'Karim', avatar: 'https://i.pravatar.cc/64?img=3', viewed: true },
  { id: 4, name: 'Sara', avatar: 'https://i.pravatar.cc/64?img=4', viewed: false },
  { id: 5, name: 'Rafi', avatar: 'https://i.pravatar.cc/64?img=5', viewed: true },
  { id: 6, name: 'Lima', avatar: 'https://i.pravatar.cc/64?img=6', viewed: false },
]

export default function StoryBar() {
  const { t } = useTranslation()
  const { user } = useSelector(state => state.auth)

  return (
    <div className="card p-4">
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
        {/* Add Story */}
        <div className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group">
          <div className="relative w-16 h-16 rounded-full overflow-hidden">
            {user?.avatar ? (
              <Image src={user.avatar} alt="Your story" width={64} height={64} className="object-cover w-full h-full" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-lg">
                {user?.name?.[0]?.toUpperCase()}
              </div>
            )}
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 group-hover:scale-110 transition-transform">
              <Plus className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium text-center w-16 truncate">{t('yourStory')}</span>
        </div>

        {/* Stories */}
        {DEMO_STORIES.map(story => (
          <div key={story.id} className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer">
            <div className={`p-0.5 rounded-full ${story.viewed ? 'bg-slate-300 dark:bg-slate-600' : 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600'}`}>
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white dark:border-slate-900">
                <Image src={story.avatar} alt={story.name} width={56} height={56} className="object-cover w-full h-full" />
              </div>
            </div>
            <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium text-center w-16 truncate">{story.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}