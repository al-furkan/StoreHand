import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Product from '@/models/Product'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const sellerId = searchParams.get('seller')
    const sort = searchParams.get('sort') || 'newest'

    const filter = { isAvailable: true }
    if (category && category !== 'all') filter.category = category
    if (search) filter.$text = { $search: search }
    if (sellerId) filter.seller = sellerId

    const sortObj = sort === 'price_asc' ? { price: 1 }
      : sort === 'price_desc' ? { price: -1 }
      : sort === 'popular' ? { sold: -1, views: -1 }
      : { createdAt: -1 }

    const skip = (page - 1) * limit
    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('seller', 'name username avatar isVerified')
        .sort(sortObj)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter)
    ])

    return NextResponse.json({ products, page, hasMore: skip + products.length < total, total })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const body = await request.json()
    const { title, description, price, originalPrice, images, category, tags, stock, condition, location, currency } = body

    if (!title || !description || !price || !images?.length) {
      return NextResponse.json({ message: 'Title, description, price and at least one image are required' }, { status: 400 })
    }

    const product = await Product.create({
      seller: auth.user._id,
      title, description, price,
      originalPrice: originalPrice || 0,
      images, category: category || 'Other',
      tags: tags || [],
      stock: stock || 0,
      condition: condition || 'New',
      location: location || '',
      currency: currency || 'BDT',
    })

    const populated = await Product.findById(product._id).populate('seller', 'name username avatar isVerified')
    return NextResponse.json({ product: populated }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}