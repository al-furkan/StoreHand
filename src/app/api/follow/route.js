import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { authenticate } from '@/middleware/auth'

export async function POST(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { targetId } = await request.json()
    if (auth.user._id.toString() === targetId) {
      return NextResponse.json({ message: 'Cannot follow yourself' }, { status: 400 })
    }

    const [me, target] = await Promise.all([
      User.findById(auth.user._id),
      User.findById(targetId)
    ])
    if (!target) return NextResponse.json({ message: 'User not found' }, { status: 404 })

    const isFollowing = me.following.includes(targetId)
    if (isFollowing) {
      me.following.pull(targetId)
      target.followers.pull(auth.user._id)
    } else {
      me.following.push(targetId)
      target.followers.push(auth.user._id)
    }

    await Promise.all([me.save(), target.save()])
    return NextResponse.json({ isFollowing: !isFollowing, followersCount: target.followers.length })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}