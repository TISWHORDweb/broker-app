import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { getAuthenticatedUser, requireUser } from '@/lib/auth-utils'
import Order from '@/models/Order'
import Account from '@/models/Account'

// GET - Get all orders (open positions and closed trades)
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const accountLogin = searchParams.get('accountLogin')
    const status = searchParams.get('status') // 'OPEN' or 'CLOSED'
    const accountType = searchParams.get('accountType') // 'live' or 'demo'
    const limit = parseInt(searchParams.get('limit') || '50')

    const query: any = { userId: user.id }
    if (accountLogin) query.accountLogin = accountLogin
    if (status) query.status = status

    // If accountType filter is provided, filter by account type
    let orders = await Order.find(query)
      .sort({ openTime: -1 })
      .limit(limit)
      .lean()

    // Filter by account type if specified
    if (accountType) {
      const accounts = await Account.find({ userId: user.id, accountType }).lean()
      const accountLogins = accounts.map((acc: any) => acc.accountLogin)
      orders = orders.filter((order: any) => accountLogins.includes(order.accountLogin))
    }

    return NextResponse.json({ success: true, orders }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching orders:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

// POST - Place a new order (open position)
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireUser()

    const body = await request.json()
    const {
      accountLogin,
      symbol,
      type,
      volume,
      openPrice,
      stopLoss,
      takeProfit,
    } = body

    // Validation
    if (!accountLogin || !symbol || !type || !volume || !openPrice) {
      return NextResponse.json(
        { error: 'Missing required fields' },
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

    // Calculate leverage from account
    const leverage = parseInt(account.leverage.split(':')[1]) || 200
    const contractSize = 100000 // Standard lot size
    const marginRequired = (volume * contractSize * openPrice) / leverage

    // Check if user has enough free margin
    const openOrders = await Order.find({
      userId: user.id,
      accountLogin,
      status: 'OPEN',
    }).lean()

    const usedMargin = openOrders.reduce((sum: number, order: any) => {
      const orderLeverage = parseInt(account.leverage.split(':')[1]) || 200
      return sum + (order.volume * contractSize * order.openPrice) / orderLeverage
    }, 0)

    const freeMargin = account.balance - usedMargin

    if (marginRequired > freeMargin) {
      return NextResponse.json(
        { error: 'Insufficient margin' },
        { status: 400 }
      )
    }

    // Calculate commission (typically $7 per lot for standard accounts)
    const commissionPerLot = 7
    const commission = volume * commissionPerLot

    // Create order
    const order = await Order.create({
      userId: user.id,
      accountLogin,
      symbol,
      type: type.toUpperCase(),
      volume,
      openPrice,
      currentPrice: openPrice,
      stopLoss: stopLoss && stopLoss > 0 ? stopLoss : undefined,
      takeProfit: takeProfit && takeProfit > 0 ? takeProfit : undefined,
      commission,
      swap: 0, // Swap calculated daily
      profit: 0,
      status: 'OPEN',
      openTime: new Date(),
    })

    return NextResponse.json(
      { success: true, order },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error creating order:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}


