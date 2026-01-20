import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { requireUser } from '@/lib/auth-utils'
import PendingOrder from '@/models/PendingOrder'
import Account from '@/models/Account'

// GET - Get all pending orders
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireUser()

    const { searchParams } = new URL(request.url)
    const accountLogin = searchParams.get('accountLogin')
    const status = searchParams.get('status') || 'PENDING'

    const query: any = { userId: user.id, status }
    if (accountLogin) query.accountLogin = accountLogin

    const pendingOrders = await PendingOrder.find(query)
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json({ success: true, pendingOrders }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching pending orders:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to fetch pending orders' },
      { status: 500 }
    )
  }
}

// POST - Create a pending order (Limit or Stop)
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireUser()

    const body = await request.json()
    const {
      accountLogin,
      symbol,
      type,
      orderType,
      volume,
      price,
      stopLoss,
      takeProfit,
      expiration,
    } = body

    // Validation
    if (!accountLogin || !symbol || !type || !orderType || !volume || !price) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (!['LIMIT', 'STOP'].includes(orderType.toUpperCase())) {
      return NextResponse.json(
        { error: 'Invalid order type. Must be LIMIT or STOP' },
        { status: 400 }
      )
    }

    // Verify account belongs to user
    const account = await Account.findOne({
      userId: user.id,
      accountLogin,
      status: 'active',
    })

    if (!account) {
      return NextResponse.json(
        { error: 'Account not found or inactive' },
        { status: 404 }
      )
    }

    // Create pending order
    const pendingOrder = await PendingOrder.create({
      userId: user.id,
      accountLogin,
      symbol,
      type: type.toUpperCase(),
      orderType: orderType.toUpperCase(),
      volume,
      price,
      stopLoss,
      takeProfit,
      expiration: expiration ? new Date(expiration) : undefined,
      status: 'PENDING',
    })

    return NextResponse.json(
      { success: true, pendingOrder },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error creating pending order:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to create pending order' },
      { status: 500 }
    )
  }
}



