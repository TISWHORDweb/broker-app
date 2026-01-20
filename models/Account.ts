import mongoose, { Schema, Document } from 'mongoose'

export interface IAccount extends Document {
  userId: mongoose.Types.ObjectId
  accountLogin: string
  accountType: 'live' | 'demo'
  currency: string
  balance: number
  equity: number
  leverage: string
  server: string
  status: 'active' | 'read-only' | 'suspended'
  createdAt: Date
  updatedAt: Date
}

const AccountSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    accountLogin: {
      type: String,
      required: true,
      unique: true,
    },
    accountType: {
      type: String,
      enum: ['live', 'demo'],
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    balance: {
      type: Number,
      default: 0,
    },
    equity: {
      type: Number,
      default: 0,
    },
    leverage: {
      type: String,
      default: '1:200',
    },
    server: {
      type: String,
      default: 'Live',
    },
    status: {
      type: String,
      enum: ['active', 'read-only', 'suspended'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Account || mongoose.model<IAccount>('Account', AccountSchema)



