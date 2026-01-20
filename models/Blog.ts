import mongoose, { Schema, Document } from 'mongoose'

export interface IBlog extends Document {
  title: string
  content: string
  excerpt: string
  category: string
  author: string
  readTime: string
  publishedAt: Date
  createdAt: Date
  updatedAt: Date
}

const BlogSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    excerpt: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    readTime: {
      type: String,
      required: true,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Blog || mongoose.model<IBlog>('Blog', BlogSchema)






