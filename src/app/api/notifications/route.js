import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Notification from '@/models/Notification'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const notifications = await Notification.find({ recipient: auth.user._id })
      .populate('sender', 'name username avatar')
      .populate('post', 'content images')
      .sort({ createdAt: -1 })
      .limit(50)
      .lean()

    const unreadCount = notifications.filter(n => !n.isRead).length
    return NextResponse.json({ notifications, unreadCount })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { action, notificationId } = await request.json()

    if (action === 'markAllRead') {
      await Notification.updateMany({ recipient: auth.user._id, isRead: false }, { isRead: true, readAt: new Date() })
    } else if (action === 'markRead' && notificationId) {
      await Notification.findByIdAndUpdate(notificationId, { isRead: true, readAt: new Date() })
    }

    return NextResponse.json({ message: 'Updated' })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}