import mongoose from 'mongoose'

const ReviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, maxlength: 500 },
}, { timestamps: true })

const ProductSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 2000 },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, default: 0 },
  currency: { type: String, default: 'BDT' },
  images: [{ type: String }],
  category: {
    type: String,
    enum: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Food', 'Automotive', 'Toys', 'Other'],
    default: 'Other'
  },
  tags: [{ type: String }],
  stock: { type: Number, default: 0 },
  sold: { type: Number, default: 0 },
  condition: { type: String, enum: ['New', 'Like New', 'Good', 'Fair', 'Poor'], default: 'New' },
  location: { type: String, default: '' },
  isAvailable: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  reviews: [ReviewSchema],
  wishlistedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  views: { type: Number, default: 0 },
}, { timestamps: true })

ProductSchema.virtual('averageRating').get(function() {
  if (!this.reviews.length) return 0
  return (this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length).toFixed(1)
})

ProductSchema.virtual('discount').get(function() {
  if (!this.originalPrice) return 0
  return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100)
})

ProductSchema.set('toJSON', { virtuals: true })

export default mongoose.models.Product || mongoose.model('Product', ProductSchema)