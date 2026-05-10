import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Post from '@/models/Post'
import { authenticate } from '@/middleware/auth'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const post = await Post.findById(params.id)
      .populate('author', 'name username avatar isVerified')
      .populate('comments.user', 'name username avatar')
    if (!post) return NextResponse.json({ message: 'Post not found' }, { status: 404 })
    return NextResponse.json({ post })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const { action, text } = await request.json()
    const post = await Post.findById(params.id)
    if (!post) return NextResponse.json({ message: 'Post not found' }, { status: 404 })

    if (action === 'like') {
      const idx = post.likes.indexOf(auth.user._id)
      if (idx === -1) post.likes.push(auth.user._id)
      else post.likes.splice(idx, 1)
    } else if (action === 'comment') {
      post.comments.push({ user: auth.user._id, text })
    } else if (action === 'save') {
      const idx = post.savedBy.indexOf(auth.user._id)
      if (idx === -1) post.savedBy.push(auth.user._id)
      else post.savedBy.splice(idx, 1)
    }

    await post.save()
    const updated = await Post.findById(params.id)
      .populate('author', 'name username avatar isVerified')
      .populate('comments.user', 'name username avatar')

    return NextResponse.json({ post: updated })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    await connectDB()
    const post = await Post.findById(params.id)
    if (!post) return NextResponse.json({ message: 'Post not found' }, { status: 404 })
    if (post.author.toString() !== auth.user._id.toString()) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    await post.deleteOne()
    return NextResponse.json({ message: 'Post deleted' })
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}