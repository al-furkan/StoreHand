import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '10')

    const filter = search
      ? { $or: [{ name: { $regex: search, $options: 'i' } }, { username: { $regex: search, $options: 'i' } }] }
      : {}

    const users = await User.find({ ...filter, _id: { $ne: auth.user._id } })
      .select('name username avatar isVerified followers following isOnline lastSeen')
      .limit(limit)
      .lean()

    return NextResponse.json({ users })
  } catch (err) {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}