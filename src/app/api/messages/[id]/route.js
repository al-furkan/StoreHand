import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { Message, Conversation } from '@/models/Message'
import { authenticate } from '@/middleware/auth'

export async function GET(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const messages = await Message.find({ conversation: params.id, isDeleted: false })
      .populate('sender', 'name username avatar')
      .sort({ createdAt: 1 })
      .lean()

    // Mark messages as read
    await Message.updateMany(
      { conversation: params.id, sender: { $ne: auth.user._id }, isRead: false },
      { isRead: true, readAt: new Date() }
    )

    return NextResponse.json({ messages })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function POST(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { text, media, mediaType } = await request.json()
    if (!text && !media) return NextResponse.json({ message: 'Message cannot be empty' }, { status: 400 })

    const message = await Message.create({
      conversation: params.id,
      sender: auth.user._id,
      text: text || '',
      media: media || '',
      mediaType: mediaType || '',
    })

    await Conversation.findByIdAndUpdate(params.id, {
      lastMessage: message._id,
      lastMessageAt: new Date(),
    })

    const populated = await Message.findById(message._id).populate('sender', 'name username avatar')
    return NextResponse.json({ message: populated }, { status: 201 })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}