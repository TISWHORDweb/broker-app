import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import Wallet from '@/models/Wallet'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    await requireAdmin()

    const { name, address, type, currency, isActive } = await request.json()

    const wallet = await Wallet.findById(params.id)
    if (!wallet) {
      return NextResponse.json({ message: 'Wallet not found' }, { status: 404 })
    }

    if (name) wallet.name = name
    if (address) wallet.address = address
    if (type) wallet.type = type
    if (currency) wallet.currency = currency
    if (typeof isActive === 'boolean') wallet.isActive = isActive

    await wallet.save()

    return NextResponse.json({ message: 'Wallet updated successfully', wallet }, { status: 200 })
  } catch (error: any) {
    console.error('Error updating wallet:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    await requireAdmin()

    const wallet = await Wallet.findById(params.id)
    if (!wallet) {
      return NextResponse.json({ message: 'Wallet not found' }, { status: 404 })
    }

    await Wallet.findByIdAndDelete(params.id)

    return NextResponse.json({ message: 'Wallet deleted successfully' }, { status: 200 })
  } catch (error: any) {
    console.error('Error deleting wallet:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}



