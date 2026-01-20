import mongoose, { Schema, Document } from 'mongoose'

export interface IWallet extends Document {
  name: string
  address: string
  type: 'crypto' | 'bank' | 'other'
  currency: string
  isActive: boolean
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const WalletSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['crypto', 'bank', 'other'],
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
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

export default mongoose.models.Wallet || mongoose.model<IWallet>('Wallet', WalletSchema)



