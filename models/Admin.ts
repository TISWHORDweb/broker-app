import mongoose, { Schema, Document } from 'mongoose'

export interface IAdmin extends Document {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  role: 'admin' | 'superadmin'
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const AdminSchema: Schema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['admin', 'superadmin'],
      required: true,
      default: 'admin',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema)



