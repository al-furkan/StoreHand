import mongoose from 'mongoose'

const MessageSchema = new mongoose.Schema({
  conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, default: '' },
  media: { type: String, default: '' },
  mediaType: { type: String, enum: ['image', 'video', 'file', ''], default: '' },
  isRead: { type: Boolean, default: false },
  readAt: { type: Date },
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true })

const ConversationSchema = new mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
  lastMessageAt: { type: Date, default: Date.now },
  unreadCount: {
    type: Map,
    of: Number,
    default: {}
  },
}, { timestamps: true })

export const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema)
export const Conversation = mongoose.models.Conversation || mongoose.model('Conversation', ConversationSchema)