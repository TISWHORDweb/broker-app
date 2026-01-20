import { NextResponse } from 'next/server'
import { getAuthenticatedUser } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import Transaction from '@/models/Transaction'
import Account from '@/models/Account'

export async function GET(request: Request) {
  try {
    await connectDB()
    const user = await getAuthenticatedUser()

    if (!user) {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }

    // Super admin can see all transactions, regular users see only their own
    const query = (user.role === 'superadmin' || user.role === 'admin')
      ? {} 
      : { userId: user.id }

    const transactions = await Transaction.find(query)
      .populate('userId', 'firstName lastName email')
      .sort({ createdAt: -1 })

    return NextResponse.json({ transactions }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching transactions:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    await connectDB()
    const user = await getAuthenticatedUser()

    if (!user) {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }

    // Only regular users can create transactions (not admins)
    if (user.role === 'admin' || user.role === 'superadmin') {
      return NextResponse.json({ message: 'Admins cannot create transactions. Use admin panel to manage transactions.' }, { status: 403 })
    }

    const { accountLogin, type, amount, walletAddress, paymentMethod } = await request.json()

    if (!accountLogin || !type || !amount || amount <= 0) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    // Verify account belongs to user
    const account = await Account.findOne({ accountLogin, userId: user.id })
    if (!account) {
      return NextResponse.json({ message: 'Account not found' }, { status: 404 })
    }

    const transaction = await Transaction.create({
      userId: user.id as any,
      accountLogin,
      type,
      amount,
      currency: account.currency,
      walletAddress,
      paymentMethod,
      status: 'pending',
    })

    return NextResponse.json({ message: 'Transaction created successfully', transaction }, { status: 201 })
  } catch (error: any) {
    console.error('Error creating transaction:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

