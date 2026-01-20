import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Wallet from '@/models/Wallet'

export async function GET(request: Request) {
  await connectDB()

  try {
    const wallet = await Wallet.findOne({ isActive: true }).sort({ createdAt: -1 })

    if (!wallet) {
      return NextResponse.json({ message: 'No active wallet found' }, { status: 404 })
    }

    return NextResponse.json({ wallet }, { status: 200 })
  } catch (error) {
    console.error('Error fetching active wallet:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}



