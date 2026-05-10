import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Product from '@/models/Product'
import { authenticate } from '@/middleware/auth'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const product = await Product.findByIdAndUpdate(
      params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('seller', 'name username avatar isVerified location').populate('reviews.user', 'name username avatar')
    if (!product) return NextResponse.json({ message: 'Product not found' }, { status: 404 })
    return NextResponse.json({ product })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { action, rating, comment, ...updateData } = await request.json()
    const product = await Product.findById(params.id)
    if (!product) return NextResponse.json({ message: 'Product not found' }, { status: 404 })

    if (action === 'wishlist') {
      const idx = product.wishlistedBy.indexOf(auth.user._id)
      if (idx === -1) product.wishlistedBy.push(auth.user._id)
      else product.wishlistedBy.splice(idx, 1)
    } else if (action === 'review') {
      const existing = product.reviews.find(r => r.user.toString() === auth.user._id.toString())
      if (existing) {
        existing.rating = rating
        existing.comment = comment
      } else {
        product.reviews.push({ user: auth.user._id, rating, comment })
      }
    } else {
      if (product.seller.toString() !== auth.user._id.toString()) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
      }
      Object.assign(product, updateData)
    }

    await product.save()
    const updated = await Product.findById(params.id).populate('seller', 'name username avatar isVerified')
    return NextResponse.json({ product: updated })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const product = await Product.findById(params.id)
    if (!product) return NextResponse.json({ message: 'Not found' }, { status: 404 })
    if (product.seller.toString() !== auth.user._id.toString()) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    await product.deleteOne()
    return NextResponse.json({ message: 'Product deleted' })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}