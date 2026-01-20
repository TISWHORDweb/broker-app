import mongoose, { Schema, Document } from 'mongoose'

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId
  accountLogin: string
  symbol: string
  type: 'BUY' | 'SELL'
  volume: number // Lot size (0.01, 0.1, 1.0, etc.)
  openPrice: number
  currentPrice: number
  stopLoss?: number
  takeProfit?: number
  commission: number
  swap: number
  profit: number // Floating P/L
  status: 'OPEN' | 'CLOSED'
  openTime: Date
  closeTime?: Date
  closePrice?: number
  comment?: string
  createdAt: Date
  updatedAt: Date
}

const OrderSchema: Schema = new Schema(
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
    volume: {
      type: Number,
      required: true,
      min: 0.01,
    },
    openPrice: {
      type: Number,
      required: true,
    },
    currentPrice: {
      type: Number,
      required: true,
    },
    stopLoss: {
      type: Number,
    },
    takeProfit: {
      type: Number,
    },
    commission: {
      type: Number,
      default: 0,
    },
    swap: {
      type: Number,
      default: 0,
    },
    profit: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['OPEN', 'CLOSED'],
      default: 'OPEN',
    },
    openTime: {
      type: Date,
      default: Date.now,
    },
    closeTime: {
      type: Date,
    },
    closePrice: {
      type: Number,
    },
    comment: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

// Index for efficient queries
OrderSchema.index({ userId: 1, accountLogin: 1, status: 1 })
OrderSchema.index({ userId: 1, openTime: -1 })

export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema)



