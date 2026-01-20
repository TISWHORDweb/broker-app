import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import Wallet from '@/models/Wallet'

export async function GET(request: Request) {
  try {
    await connectDB()
    await requireAdmin()

    const wallets = await Wallet.find().sort({ createdAt: -1 })

    return NextResponse.json({ wallets }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching wallets:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    await connectDB()
    const admin = await requireAdmin()

    const { name, address, type, currency } = await request.json()

    if (!name || !address || !type) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    const wallet = await Wallet.create({
      name,
      address,
      type,
      currency: currency || 'USD',
      createdBy: admin.id,
      isActive: true,
    })

    return NextResponse.json({ message: 'Wallet created successfully', wallet }, { status: 201 })
  } catch (error: any) {
    console.error('Error creating wallet:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

