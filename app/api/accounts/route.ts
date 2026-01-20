import { NextResponse } from 'next/server'
import { getAuthenticatedUser } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import Account from '@/models/Account'

export async function GET(request: Request) {
  try {
    await connectDB()
    const user = await getAuthenticatedUser()

    if (!user) {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }

    // Regular users see only their accounts, admins see all accounts
    const query = (user.role === 'superadmin' || user.role === 'admin')
      ? {}
      : { userId: user.id }

    const accounts = await Account.find(query).sort({ createdAt: -1 })

    return NextResponse.json({ accounts }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching accounts:', error)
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

    // Only regular users can create accounts (admins manage through admin panel)
    if (user.role === 'admin' || user.role === 'superadmin') {
      return NextResponse.json({ message: 'Admins cannot create trading accounts through this endpoint' }, { status: 403 })
    }

    const { accountType, currency, leverage, initialBalance } = await request.json()

    if (!accountType || !currency || !leverage) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    // Generate unique account login (8-9 digits)
    const accountLogin = Math.floor(10000000 + Math.random() * 90000000).toString()

    // Check if account login already exists (very unlikely but check anyway)
    const existingAccount = await Account.findOne({ accountLogin })
    if (existingAccount) {
      // Regenerate if exists
      const newAccountLogin = Math.floor(10000000 + Math.random() * 90000000).toString()
      const account = await Account.create({
        userId: user.id as any,
        accountLogin: newAccountLogin,
        accountType,
        currency,
        leverage,
        server: accountType === 'live' ? 'Live' : 'Demo',
        balance: accountType === 'demo' ? (initialBalance || 10000) : (initialBalance || 0),
        equity: accountType === 'demo' ? (initialBalance || 10000) : (initialBalance || 0),
        status: 'active',
      })

      return NextResponse.json({ message: 'Account created successfully', account }, { status: 201 })
    }

    const account = await Account.create({
      userId: user.id as any,
      accountLogin,
      accountType,
      currency,
      leverage,
      server: accountType === 'live' ? 'Live' : 'Demo',
      balance: accountType === 'demo' ? (initialBalance || 10000) : (initialBalance || 0),
      equity: accountType === 'demo' ? (initialBalance || 10000) : (initialBalance || 0),
      status: 'active',
    })

    return NextResponse.json({ message: 'Account created successfully', account }, { status: 201 })
  } catch (error: any) {
    console.error('Error creating account:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

