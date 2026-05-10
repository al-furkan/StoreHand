'use client'
import { useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { fetchPosts } from '@/redux/postSlice'
import { fetchMe } from '@/redux/authSlice'
import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'
import StoryBar from '@/components/story/StoryBar'
import CreatePost from '@/components/post/CreatePost'
import PostCard from '@/components/post/PostCard'
import RightPanel from '@/components/layout/RightPanel'
import Loader from '@/components/ui/Loader'
import { Loader2, RefreshCw } from 'lucide-react'

export default function HomePage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const router = useRouter()
  const { user, loading: authLoading } = useSelector(state => state.auth)
  const { posts, loading, hasMore, page } = useSelector(state => state.posts)

  useEffect(() => {
    dispatch(fetchMe())
  }, [dispatch])

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login')
  }, [user, authLoading, router])

  useEffect(() => {
    if (user) dispatch(fetchPosts({ page: 1, limit: 10 }))
  }, [user, dispatch])

  const loadMore = useCallback(() => {
    if (!loading && hasMore) dispatch(fetchPosts({ page: page + 1, limit: 10 }))
  }, [loading, hasMore, page, dispatch])

  if (authLoading) return <Loader fullscreen />
  if (!user) return null

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        <div className="flex gap-6">
          <Sidebar />

          {/* Feed */}
          <main className="flex-1 min-w-0 max-w-2xl mx-auto space-y-4">
            <StoryBar />
            <CreatePost />

            {loading && posts.length === 0 ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <PostSkeleton key={i} />)}
              </div>
            ) : posts.length === 0 ? (
              <div className="card p-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center mx-auto mb-4">
                  <RefreshCw className="w-7 h-7 text-brand-500" />
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">No posts yet</h3>
                <p className="text-sm text-slate-500">{t('noPostsYet')}</p>
              </div>
            ) : (
              <>
                {posts.map(post => <PostCard key={post._id} post={post} />)}
                {hasMore && (
                  <div className="flex justify-center py-4">
                    <button onClick={loadMore} disabled={loading}
                      className="btn-secondary flex items-center gap-2">
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                      Load more
                    </button>
                  </div>
                )}
                {!hasMore && posts.length > 0 && (
                  <p className="text-center text-sm text-slate-400 py-4">You're all caught up! ✨</p>
                )}
              </>
            )}
          </main>

          <RightPanel />
        </div>
      </div>
    </div>
  )
}

function PostSkeleton() {
  return (
    <div className="card p-4 space-y-3 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full shimmer" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3.5 w-32 shimmer rounded-lg" />
          <div className="h-3 w-20 shimmer rounded-lg" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3.5 shimmer rounded-lg" />
        <div className="h-3.5 shimmer rounded-lg w-4/5" />
      </div>
      <div className="h-48 shimmer rounded-xl" />
      <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="h-8 flex-1 shimmer rounded-xl" />
        <div className="h-8 flex-1 shimmer rounded-xl" />
        <div className="h-8 flex-1 shimmer rounded-xl" />
      </div>
    </div>
  )
}