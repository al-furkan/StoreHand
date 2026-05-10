import mongoose from 'mongoose'

const StorySchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  media: { type: String, required: true },
  mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
  text: { type: String, default: '' },
  textColor: { type: String, default: '#ffffff' },
  bg: { type: String, default: '' },
  viewers: [{ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, viewedAt: { type: Date, default: Date.now } }],
  expiresAt: { type: Date, default: () => new Date(Date.now() + 24*60*60*1000) },
}, { timestamps: true })

StorySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export default mongoose.models.Story || mongoose.model('Story', StorySchema)