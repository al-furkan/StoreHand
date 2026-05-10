import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { Message, Conversation } from '@/models/Message'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const conversations = await Conversation.find({ participants: auth.user._id })
      .populate('participants', 'name username avatar isOnline lastSeen')
      .populate('lastMessage')
      .sort({ lastMessageAt: -1 })
      .lean()

    return NextResponse.json({ conversations })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { participantId } = await request.json()

    let conversation = await Conversation.findOne({
      participants: { $all: [auth.user._id, participantId], $size: 2 }
    })

    if (!conversation) {
      conversation = await Conversation.create({ participants: [auth.user._id, participantId] })
    }

    return NextResponse.json({ conversation })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}