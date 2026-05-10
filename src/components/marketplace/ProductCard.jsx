'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Heart, Star, BadgeCheck, ShoppingBag, Eye } from 'lucide-react'
import { toggleWishlist } from '@/redux/productSlice'

export default function ProductCard({ product }) {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const isWishlisted = product.wishlistedBy?.includes(user?._id)
  const discount = product.originalPrice > 0
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const avgRating = product.reviews?.length
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : 0

  return (
    <div className="card overflow-hidden group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-slate-300" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && (
            <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
              -{discount}% {t('off')}
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-brand-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); dispatch(toggleWishlist(product._id)) }}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
            isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 dark:bg-slate-800/90 text-slate-500 hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Stock */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-black/70 text-white text-sm font-bold px-3 py-1 rounded-lg">{t('outOfStock')}</span>
          </div>
        )}

        {/* Quick view overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-2">
          <Link
            href={`/store/${product._id}`}
            className="flex items-center justify-center gap-2 w-full py-2 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 transition-colors"
          >
            <Eye className="w-4 h-4" /> {t('viewDetails')}
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <Link href={`/store/${product._id}`}>
          <h3 className="font-semibold text-sm text-slate-800 dark:text-white line-clamp-2 hover:text-brand-600 transition-colors leading-snug mb-1">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-2">
          {avgRating > 0 && (
            <>
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{avgRating}</span>
              <span className="text-xs text-slate-400">({product.reviews?.length})</span>
            </>
          )}
          <span className="text-xs text-slate-400 ml-auto">{product.category}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-base font-black text-brand-600 dark:text-brand-400">
              ৳{product.price?.toLocaleString()}
            </span>
            {product.originalPrice > 0 && (
              <span className="text-xs text-slate-400 line-through ml-1.5">৳{product.originalPrice?.toLocaleString()}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            {product.seller?.isVerified && <BadgeCheck className="w-3.5 h-3.5 text-brand-500" />}
            <span className="truncate max-w-[70px]">{product.seller?.name}</span>
          </div>
        </div>
      </div>
    </div>
  )
}