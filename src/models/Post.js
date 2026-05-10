import mongoose from 'mongoose'

const CommentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, maxlength: 500 },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

const PostSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, maxlength: 2000, default: '' },
  images: [{ type: String }],
  video: { type: String, default: '' },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [CommentSchema],
  shares: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  sharedFrom: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', default: null },
  visibility: { type: String, enum: ['public', 'friends', 'private'], default: 'public' },
  feeling: { type: String, default: '' },
  location: { type: String, default: '' },
  tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

export default mongoose.models.Post || mongoose.model('Post', PostSchema)