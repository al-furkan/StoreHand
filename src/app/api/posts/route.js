import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Post from '@/models/Post'
import { authenticate } from '@/middleware/auth'

export async function GET(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB();
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const userId = searchParams.get('userId')

    const filter = userId ? { author: userId } : {}
    const skip = (page - 1) * limit

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .populate('author', 'name username avatar isVerified')
        .populate('comments.user', 'name username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Post.countDocuments(filter)
    ])

    return NextResponse.json({
      posts,
      page,
      hasMore: skip + posts.length < total,
      total
    })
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
    const { content, images, video, visibility, feeling, location } = await request.json()

    if (!content && !images?.length && !video) {
      return NextResponse.json({ message: 'Post cannot be empty' }, { status: 400 })
    }

    const post = await Post.create({
      author: auth.user._id,
      content: content || '',
      images: images || [],
      video: video || '',
      visibility: visibility || 'public',
      feeling: feeling || '',
      location: location || '',
    })

    const populated = await Post.findById(post._id)
      .populate('author', 'name username avatar isVerified')

    return NextResponse.json({ post: populated }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}