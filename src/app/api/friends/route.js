import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const user = await User.findById(auth.user._id)
      .populate('friends', 'name username avatar isVerified isOnline lastSeen')
      .populate('friendRequests.from', 'name username avatar isVerified')
      .lean()

    return NextResponse.json({
      friends: user.friends,
      requests: user.friendRequests?.filter(r => r.status === 'pending') || []
    })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { targetId, action } = await request.json()

    if (action === 'send_request') {
      await User.findByIdAndUpdate(targetId, {
        $push: { friendRequests: { from: auth.user._id, status: 'pending' } }
      })
      return NextResponse.json({ message: 'Friend request sent' })
    }

    if (action === 'accept') {
      await User.findByIdAndUpdate(auth.user._id, {
        $push: { friends: targetId },
        $pull: { friendRequests: { from: targetId } }
      })
      await User.findByIdAndUpdate(targetId, { $push: { friends: auth.user._id } })
      return NextResponse.json({ message: 'Friend request accepted' })
    }

    if (action === 'reject') {
      await User.findByIdAndUpdate(auth.user._id, {
        $pull: { friendRequests: { from: targetId } }
      })
      return NextResponse.json({ message: 'Friend request rejected' })
    }

    return NextResponse.json({ message: 'Unknown action' }, { status: 400 })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}