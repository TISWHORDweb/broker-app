import mongoose, { Schema, Document } from 'mongoose'

export interface INews extends Document {
  title: string
  content: string
  excerpt: string
  category: string
  author: string
  publishedAt: Date
  createdAt: Date
  updatedAt: Date
}

const NewsSchema: Schema = new Schema(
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
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.News || mongoose.model<INews>('News', NewsSchema)






