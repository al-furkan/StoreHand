import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Story from '@/models/Story'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const now = new Date()
    const stories = await Story.find({ expiresAt: { $gt: now } })
      .populate('author', 'name username avatar isVerified')
      .sort({ createdAt: -1 })
      .lean()

    // Group by author
    const grouped = {}
    stories.forEach(s => {
      const authorId = s.author._id.toString()
      if (!grouped[authorId]) grouped[authorId] = { author: s.author, stories: [] }
      grouped[authorId].stories.push(s)
    })

    return NextResponse.json({ storyGroups: Object.values(grouped) })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { media, mediaType, text, textColor, bg } = await request.json()
    if (!media) return NextResponse.json({ message: 'Media is required' }, { status: 400 })

    const story = await Story.create({
      author: auth.user._id,
      media, mediaType: mediaType || 'image',
      text: text || '', textColor: textColor || '#ffffff',
      bg: bg || '',
    })

    const populated = await Story.findById(story._id).populate('author', 'name username avatar')
    return NextResponse.json({ story: populated }, { status: 201 })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}