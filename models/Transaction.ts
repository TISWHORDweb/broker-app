import mongoose, { Schema, Document } from 'mongoose'

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId
  accountLogin: string
  type: 'deposit' | 'withdrawal'
  amount: number
  currency: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  walletAddress?: string
  paymentMethod?: string
  transactionHash?: string
  adminNotes?: string
  processedBy?: mongoose.Types.ObjectId
  processedAt?: Date
  createdAt: Date
  updatedAt: Date
}

const TransactionSchema: Schema = new Schema(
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
    type: {
      type: String,
      enum: ['deposit', 'withdrawal'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'completed'],
      default: 'pending',
    },
    walletAddress: {
      type: String,
    },
    paymentMethod: {
      type: String,
    },
    transactionHash: {
      type: String,
    },
    adminNotes: {
      type: String,
    },
    processedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    processedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema)



