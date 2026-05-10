'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  Star, Heart, ShoppingBag, MessageCircle, BadgeCheck,
  MapPin, ChevronLeft, Package, Shield, Truck, Share2, Eye
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Loader from '@/components/ui/Loader'

export default function ProductDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { t } = useTranslation()
  const { user } = useSelector(state => state.auth)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImg, setSelectedImg] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [buying, setBuying] = useState(false)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(r => {
        setProduct(r.data.product)
        setIsWishlisted(r.data.product.wishlistedBy?.includes(user?._id))
        setLoading(false)
      })
      .catch(() => { setLoading(false); router.replace('/store') })
  }, [id, user])

  const handleWishlist = async () => {
    try {
      const token = localStorage.getItem('sh_token')
      await axios.put(`/api/products/${id}`, { action: 'wishlist' }, { headers: { Authorization: `Bearer ${token}` } })
      setIsWishlisted(!isWishlisted)
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
    } catch { toast.error('Failed') }
  }

  const avgRating = product?.reviews?.length
    ? (product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length).toFixed(1)
    : 0

  const discount = product?.originalPrice > 0
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  if (loading) return <><Navbar /><Loader fullscreen /></>

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <button onClick={() => router.back()} className="flex items-center gap-1.5 hover:text-brand-600 transition-colors font-medium">
            <ChevronLeft className="w-4 h-4" /> {t('back')}
          </button>
          <span>/</span>
          <Link href="/store" className="hover:text-brand-600 transition-colors">{t('store')}</Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-300 truncate max-w-xs">{product?.title}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Images */}
          <div className="space-y-3">
            <div className="card overflow-hidden aspect-square relative group">
              {product?.images?.[selectedImg] ? (
                <Image src={product.images[selectedImg]} alt={product.title} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800">
                  <ShoppingBag className="w-20 h-20 text-slate-300" />
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-accent text-white font-black text-sm px-3 py-1.5 rounded-xl">
                  -{discount}% OFF
                </div>
              )}
            </div>
            {product?.images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImg(i)}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImg === i ? 'border-brand-500 shadow-brand' : 'border-transparent hover:border-brand-300'
                    }`}>
                    <Image src={img} alt="" width={64} height={64} className="object-cover w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-brand-600 bg-brand-50 dark:bg-brand-950/30 px-2.5 py-1 rounded-lg mb-2 inline-block">
                    {product?.category}
                  </span>
                  <h1 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">{product?.title}</h1>
                </div>
                <button onClick={handleWishlist}
                  className={`p-3 rounded-2xl border-2 transition-all flex-shrink-0 ${
                    isWishlisted ? 'border-red-300 bg-red-50 text-red-500 dark:border-red-800 dark:bg-red-950/30'
                      : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-red-300 hover:text-red-500'
                  }`}>
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-4 h-4 ${s <= avgRating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-300'}`} />
                  ))}
                </div>
                <span className="font-semibold text-sm text-slate-700 dark:text-slate-300">{avgRating}</span>
                <span className="text-sm text-slate-500">({product?.reviews?.length || 0} {t('reviews')})</span>
                <span className="text-sm text-slate-500">· {product?.views || 0} views</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-brand-600">৳{product?.price?.toLocaleString()}</span>
              {product?.originalPrice > 0 && (
                <span className="text-lg text-slate-400 line-through">৳{product.originalPrice?.toLocaleString()}</span>
              )}
              {discount > 0 && (
                <span className="text-sm font-bold text-green-600 bg-green-50 dark:bg-green-950/30 px-2 py-0.5 rounded-lg">
                  Save ৳{(product.originalPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            {/* Condition & Stock */}
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1.5 rounded-xl text-sm font-semibold ${
                product?.stock > 0 ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400'
                  : 'bg-red-50 dark:bg-red-950/30 text-red-600'
              }`}>
                {product?.stock > 0 ? `${t('inStock')} (${product.stock})` : t('outOfStock')}
              </span>
              <span className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400">
                {product?.condition}
              </span>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">{t('description')}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{product?.description}</p>
            </div>

            {/* Quantity */}
            {product?.stock > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Quantity:</span>
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold transition-colors">−</button>
                  <span className="px-4 py-2 text-sm font-bold text-slate-800 dark:text-white border-x border-slate-200 dark:border-slate-700">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold transition-colors">+</button>
                </div>
              </div>
            )}

            {/* Buy buttons */}
            <div className="flex gap-3">
              <button
                disabled={!product?.stock || buying}
                onClick={() => { setBuying(true); toast.success('Order placed! 🎉'); setTimeout(() => setBuying(false), 2000) }}
                className="flex-1 btn-primary flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed">
                <ShoppingBag className="w-5 h-5" /> {t('buyNow')}
              </button>
              <Link href={`/messages?userId=${product?.seller?._id}`}
                className="btn-secondary flex items-center justify-center gap-2 px-4 py-3">
                <MessageCircle className="w-5 h-5" /> Chat
              </Link>
              <button className="p-3 btn-secondary">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, text: 'Secure Payment' },
                { icon: Truck, text: 'Fast Delivery' },
                { icon: Package, text: 'Easy Returns' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                  <Icon className="w-5 h-5 text-brand-600" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{text}</span>
                </div>
              ))}
            </div>

            {/* Seller */}
            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
              <Link href={`/profile/${product?.seller?._id}`} className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  {product?.seller?.avatar ? (
                    <Image src={product.seller.avatar} alt={product.seller.name} width={48} height={48} className="object-cover w-full h-full" />
                  ) : (
                    <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold">
                      {product?.seller?.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <Link href={`/profile/${product?.seller?._id}`} className="font-semibold text-sm text-slate-800 dark:text-white hover:text-brand-600 transition-colors">
                    {product?.seller?.name}
                  </Link>
                  {product?.seller?.isVerified && <BadgeCheck className="w-4 h-4 text-brand-500" />}
                </div>
                <p className="text-xs text-slate-500">@{product?.seller?.username}</p>
                {product?.seller?.location && (
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{product.seller.location}</p>
                )}
              </div>
              <Link href={`/profile/${product?.seller?._id}`} className="btn-secondary text-xs px-3 py-1.5">
                View Shop
              </Link>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product?.reviews?.length > 0 && (
          <div className="card p-6 mt-8">
            <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-4">{t('reviews')} ({product.reviews.length})</h3>
            <div className="space-y-4">
              {product.reviews.map((review, i) => (
                <div key={i} className="flex gap-3 pb-4 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                    {review.user?.avatar ? (
                      <Image src={review.user.avatar} alt={review.user.name} width={40} height={40} className="object-cover w-full h-full" />
                    ) : (
                      <div className="w-full h-full bg-gradient-brand flex items-center justify-center text-white font-bold text-sm">
                        {review.user?.name?.[0]?.toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-slate-800 dark:text-white">{review.user?.name}</span>
                      <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-300'}`} />)}</div>
                    </div>
                    {review.comment && <p className="text-sm text-slate-600 dark:text-slate-400">{review.comment}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}