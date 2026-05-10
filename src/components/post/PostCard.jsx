'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Trash2, BadgeCheck } from 'lucide-react'
import { likePost, addComment, deletePost } from '@/redux/postSlice'
import { formatDistanceToNow } from 'date-fns'
import toast from 'react-hot-toast'

export default function PostCard({ post }) {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const isLiked = post.likes?.includes(user?._id)
  const isSaved = post.savedBy?.includes(user?._id)
  const isOwner = post.author?._id === user?._id
  const contentTrimmed = post.content?.length > 200 && !expanded
  const displayContent = contentTrimmed ? post.content.slice(0, 200) + '...' : post.content

  const handleLike = () => dispatch(likePost(post._id))
  const handleComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    await dispatch(addComment({ postId: post._id, text: comment }))
    setComment('')
  }
  const handleDelete = async () => {
    await dispatch(deletePost(post._id))
    toast.success('Post deleted')
    setShowMenu(false)
  }

  return (
    <div className="card overflow-hidden animate-fade-up">
      {/* Header */}
      <div className="flex items-start justify-between p-4 pb-3">
        <Link href={`/profile/${post.author?._id}`} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white dark:ring-slate-800 shadow-sm flex-shrink-0">
            {post.author?.avatar ? (
              <Image src={post.author.avatar} alt={post.author.name} width={40} height={40} className="object-cover w-full h-full" />
            ) : (
              <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold">
                {post.author?.name?.[0]?.toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm text-slate-800 dark:text-white group-hover:text-brand-600 transition-colors">{post.author?.name}</span>
              {post.author?.isVerified && <BadgeCheck className="w-4 h-4 text-brand-500 fill-brand-100" />}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>@{post.author?.username}</span>
              <span>·</span>
              <span>{post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : ''}</span>
              {post.feeling && <span>· {post.feeling}</span>}
            </div>
          </div>
        </Link>

        <div className="relative">
          <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <MoreHorizontal className="w-5 h-5 text-slate-500" />
          </button>
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-9 w-44 card py-1 z-20">
                {isOwner && (
                  <button onClick={handleDelete} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                    <Trash2 className="w-4 h-4" /> Delete Post
                  </button>
                )}
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{displayContent}</p>
          {post.content?.length > 200 && (
            <button onClick={() => setExpanded(!expanded)} className="text-brand-600 text-sm font-medium mt-1 hover:underline">
              {expanded ? t('seeLess') : t('seeMore')}
            </button>
          )}
        </div>
      )}

      {/* Images */}
      {post.images?.length > 0 && (
        <div className={`${post.images.length === 1 ? '' : 'grid grid-cols-2 gap-0.5'} overflow-hidden`}>
          {post.images.slice(0, 4).map((img, i) => (
            <div key={i} className={`relative ${post.images.length === 1 ? 'aspect-video' : 'aspect-square'} overflow-hidden`}>
              <Image src={img} alt="" fill className="object-cover hover:scale-105 transition-transform duration-300 cursor-pointer" />
              {i === 3 && post.images.length > 4 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">+{post.images.length - 4}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
          <span>{post.likes?.length || 0} likes</span>
          <button onClick={() => setShowComments(!showComments)} className="hover:underline">
            {post.comments?.length || 0} comments
          </button>
        </div>

        <div className="flex items-center gap-1 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={handleLike}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              isLiked ? 'text-red-500 bg-red-50 dark:bg-red-950/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
            {t('like')}
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> {t('comment')}
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Share2 className="w-4 h-4" /> {t('share')}
          </button>
          <button className={`p-2 rounded-xl transition-colors ${isSaved ? 'text-brand-600 bg-brand-50 dark:bg-brand-950/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-brand-500' : ''}`} />
          </button>
        </div>

        {/* Comments */}
        {showComments && (
          <div className="mt-3 space-y-3">
            {post.comments?.slice(0, 3).map(c => (
              <div key={c._id} className="flex gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  {c.user?.avatar ? (
                    <Image src={c.user.avatar} alt={c.user.name} width={32} height={32} className="object-cover w-full h-full" />
                  ) : (
                    <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white text-xs font-bold">
                      {c.user?.name?.[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2">
                  <span className="text-xs font-semibold text-slate-800 dark:text-white">{c.user?.name}</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{c.text}</p>
                </div>
              </div>
            ))}

            <form onSubmit={handleComment} className="flex gap-2.5">
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                {user?.avatar ? (
                  <Image src={user.avatar} alt={user.name} width={32} height={32} className="object-cover w-full h-full" />
                ) : (
                  <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.[0]}
                  </div>
                )}
              </div>
              <div className="flex-1 flex gap-2">
                <input
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder={t('writeComment')}
                  className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2 text-xs text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 border border-transparent focus:border-brand-500/30"
                />
                <button type="submit" className="px-3 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold hover:bg-brand-700 transition-colors">
                  {t('post')}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}