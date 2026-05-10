import { verifyToken, getTokenFromHeaders } from '@/lib/jwt'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { NextResponse } from 'next/server'

export async function authenticate(request) {
  try {
    const token = getTokenFromHeaders(request)
    if (!token) return { error: 'No token provided', status: 401 }
    const decoded = verifyToken(token)
    if (!decoded) return { error: 'Invalid or expired token', status: 401 }
    await connectDB()
    const user = await User.findById(decoded.userId).select('-password')
    if (!user) return { error: 'User not found', status: 401 }
    return { user }
  } catch {
    return { error: 'Authentication failed', status: 500 }
  }
}

export function withAuth(handler) {
  return async (request, context) => {
    const auth = await authenticate(request)
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status })
    }
    return handler(request, context, auth.user)
  }
}