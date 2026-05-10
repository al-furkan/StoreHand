import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { authenticate } from '@/middleware/auth'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(request) {
  try {
    const auth = await authenticate(request)
    if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status })

    const { data, folder = 'storehand' } = await request.json()
    if (!data) return NextResponse.json({ message: 'No data provided' }, { status: 400 })

    const result = await cloudinary.uploader.upload(data, {
      folder,
      resource_type: 'auto',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    })

    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ message: 'Upload failed' }, { status: 500 })
  }
}