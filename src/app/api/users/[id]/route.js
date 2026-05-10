import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { authenticate } from '@/middleware/auth'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const user = await User.findById(params.id)
      .select('-password')
      .populate('followers', 'name username avatar isVerified')
      .populate('following', 'name username avatar isVerified')
    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 })
    return NextResponse.json({ user })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })
    if (auth.user._id.toString() !== params.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    await connectDB()
    const { name, bio, website, location, avatar, cover, preferredLanguage } = await request.json()
    const user = await User.findByIdAndUpdate(
      params.id,
      { $set: { name, bio, website, location, avatar, cover, preferredLanguage } },
      { new: true, runValidators: true }
    ).select('-password')
    return NextResponse.json({ user })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}