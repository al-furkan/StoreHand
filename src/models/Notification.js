import mongoose from 'mongoose'

const NotificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: {
    type: String,
    enum: ['like', 'comment', 'follow', 'friend_request', 'friend_accept', 'mention', 'share', 'product_review', 'message', 'purchase'],
    required: true
  },
  post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', default: null },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', default: null },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false },
  readAt: { type: Date },
  link: { type: String, default: '' },
}, { timestamps: true })

export default mongoose.models.Notification || mongoose.model('Notification', NotificationSchema)