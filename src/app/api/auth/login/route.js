import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password)
      return NextResponse.json({ error: 'ইমেইল ও পাসওয়ার্ড দিন' }, { status: 400 });

    const user = await User.findOne({ email }).select('+password');
    if (!user) return NextResponse.json({ error: 'ইমেইল বা পাসওয়ার্ড ভুল' }, { status: 401 });

    const match = await user.comparePassword(password);
    if (!match) return NextResponse.json({ error: 'ইমেইল বা পাসওয়ার্ড ভুল' }, { status: 401 });

    await User.findByIdAndUpdate(user._id, { isOnline: true });
    const token = signToken({ userId: user._id, email: user.email });

    const res = NextResponse.json({
      message: 'লগইন সফল',
      user: { _id: user._id, name: user.name, email: user.email, username: user.username, avatar: user.avatar, coverPhoto: user.coverPhoto, bio: user.bio },
    });
    res.cookies.set('sh_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 7 * 24 * 60 * 60 });
    return res;
  } catch (err) {
    return NextResponse.json({ error: err.message || 'সার্ভার ত্রুটি' }, { status: 500 });
  }
}import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { signToken } from '@/lib/jwt'

export async function POST(request) {
  try {
    await connectDB()
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 })
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
    if (!user) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 })
    }

    const token = signToken({ userId: user._id.toString(), email: user.email })
    const userObj = user.toObject()
    delete userObj.password

    const response = NextResponse.json({ user: userObj, token }, { status: 200 })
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