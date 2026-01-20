import mongoose, { Schema, Document } from 'mongoose'

export interface IPendingOrder extends Document {
  userId: mongoose.Types.ObjectId
  accountLogin: string
  symbol: string
  type: 'BUY' | 'SELL'
  orderType: 'LIMIT' | 'STOP'
  volume: number
  price: number
  stopLoss?: number
  takeProfit?: number
  expiration?: Date
  status: 'PENDING' | 'EXECUTED' | 'CANCELLED' | 'EXPIRED'
  createdAt: Date
  updatedAt: Date
}

const PendingOrderSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    accountLogin: {
      type: String,
      required: true,
    },
    symbol: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['BUY', 'SELL'],
      required: true,
    },
    orderType: {
      type: String,
      enum: ['LIMIT', 'STOP'],
      required: true,
    },
    volume: {
      type: Number,
      required: true,
      min: 0.01,
    },
    price: {
      type: Number,
      required: true,
    },
    stopLoss: {
      type: Number,
    },
    takeProfit: {
      type: Number,
    },
    expiration: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['PENDING', 'EXECUTED', 'CANCELLED', 'EXPIRED'],
      default: 'PENDING',
    },
  },
  {
    timestamps: true,
  }
)

// Index for efficient queries
PendingOrderSchema.index({ userId: 1, accountLogin: 1, status: 1 })
PendingOrderSchema.index({ status: 1, price: 1 })

export default mongoose.models.PendingOrder || mongoose.model<IPendingOrder>('PendingOrder', PendingOrderSchema)



