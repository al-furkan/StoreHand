import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { signToken } from '@/lib/jwt'

export async function POST(request) {
  try {
    await connectDB()
    const { name, username, email, password } = await request.json()

    if (!name || !username || !email || !password) {
      return NextResponse.json({ message: 'All fields are required' }, { status: 400 })
    }
    if (password.length < 6) {
      return NextResponse.json({ message: 'Password must be at least 6 characters' }, { status: 400 })
    }

    const existing = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }] })
    if (existing) {
      return NextResponse.json({
        message: existing.email === email.toLowerCase() ? 'Email already in use' : 'Username already taken'
      }, { status: 409 })
    }

    const user = await User.create({ name, username: username.toLowerCase(), email: email.toLowerCase(), password })
    const token = signToken({ userId: user._id.toString(), email: user.email })
    const userObj = user.toObject()
    delete userObj.password

    const response = NextResponse.json({ user: userObj, token }, { status: 201 })
    response.cookies.set('sh_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    })
    return response
  } catch (err) {
    console.error(err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}