import mongoose, { Schema, Document, Types } from 'mongoose'

export interface INotification extends Document {
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  recipients: Types.ObjectId[] // Empty array means all users
  readBy: Types.ObjectId[]
  createdBy: Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const NotificationSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['info', 'success', 'warning', 'error'],
      default: 'info',
    },
    recipients: [{
      type: Schema.Types.ObjectId,
      ref: 'User',
    }],
    readBy: [{
      type: Schema.Types.ObjectId,
      ref: 'User',
    }],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema)

