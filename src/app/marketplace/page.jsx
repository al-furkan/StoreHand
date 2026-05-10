'use client'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Search, SlidersHorizontal, Plus, Grid2X2, List, X, ChevronDown, ShoppingBag } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'
import ProductCard from '@/components/marketplace/ProductCard'
import AddProduct from '@/components/marketplace/AddProduct'
import Loader from '@/components/ui/Loader'
import { fetchProducts } from '@/redux/productSlice'
import { fetchMe } from '@/redux/authSlice'

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Food', 'Automotive', 'Toys', 'Other']
const SORTS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
]

export default function StorePage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const { products, loading } = useSelector(state => state.products)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('newest')
  const [view, setView] = useState('grid')
  const [showAdd, setShowAdd] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 100000])

  useEffect(() => { dispatch(fetchMe()) }, [dispatch])

  useEffect(() => {
    dispatch(fetchProducts({
      category: category === 'All' ? '' : category,
      search,
      sort,
      page: 1,
      limit: 20,
    }))
  }, [category, sort, dispatch])

  const handleSearch = (e) => {
    e.preventDefault()
    dispatch(fetchProducts({ search, category: category === 'All' ? '' : category, sort, page: 1, limit: 20 }))
  }

  const filtered = products.filter(p =>
    (priceRange[0] === 0 || p.price >= priceRange[0]) &&
    (priceRange[1] === 100000 || p.price <= priceRange[1])
  )

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        <div className="flex gap-6">
          <Sidebar />

          <main className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <ShoppingBag className="w-6 h-6 text-brand-600" /> {t('store')}
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">Discover amazing products from our community</p>
              </div>
              <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2 text-sm">
                <Plus className="w-4 h-4" /> {t('addProduct')}
              </button>
            </div>

            {/* Search & Filters */}
            <div className="card p-4 mb-5">
              <div className="flex gap-3 mb-4">
                <form onSubmit={handleSearch} className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder={t('searchProducts')}
                    className="input-field pl-10 h-10"
                  />
                  {search && (
                    <button type="button" onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </form>

                <div className="relative">
                  <select value={sort} onChange={e => setSort(e.target.value)}
                    className="input-field h-10 pr-8 cursor-pointer appearance-none pl-3 min-w-[160px] text-sm">
                    {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>

                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                  <button onClick={() => setView('grid')} className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-brand-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                    <Grid2X2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setView('list')} className={`p-2.5 transition-colors ${view === 'list' ? 'bg-brand-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setCategory(cat)}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      category === cat
                        ? 'bg-brand-600 text-white shadow-brand'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}>
                    {cat === 'All' ? t('allCategories') : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between mb-4 px-1">
              <p className="text-sm text-slate-500">
                {loading ? 'Loading...' : `${filtered.length} products found`}
              </p>
              {category !== 'All' && (
                <button onClick={() => setCategory('All')} className="flex items-center gap-1 text-sm text-brand-600 hover:underline">
                  <X className="w-3.5 h-3.5" /> Clear filter
                </button>
              )}
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="card p-16 text-center">
                <ShoppingBag className="w-14 h-14 text-slate-300 mx-auto mb-4" />
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">No products found</h3>
                <p className="text-sm text-slate-500 mb-4">Try adjusting your search or filters</p>
                <button onClick={() => { setSearch(''); setCategory('All') }} className="btn-primary text-sm">
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className={view === 'grid'
                ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
                : 'space-y-3'
              }>
                {filtered.map(product => <ProductCard key={product._id} product={product} />)}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAdd && <AddProduct onClose={() => setShowAdd(false)} />}
    </div>
  )
}

function ProductSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="aspect-square shimmer" />
      <div className="p-3 space-y-2">
        <div className="h-3.5 shimmer rounded-lg" />
        <div className="h-3 shimmer rounded-lg w-2/3" />
        <div className="h-4 w-1/2 shimmer rounded-lg" />
      </div>
    </div>
  )
}