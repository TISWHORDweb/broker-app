import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { requireUser } from '@/lib/auth-utils'
import Order from '@/models/Order'
import Account from '@/models/Account'

// POST - Update all open orders with current market prices and recalculate P/L
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireUser()

    const body = await request.json()
    const { prices, accountLogin } = body // prices: { symbol: { bid: number, ask: number } } or { symbol: price }

    if (!prices || typeof prices !== 'object') {
      return NextResponse.json(
        { error: 'Prices object is required' },
        { status: 400 }
      )
    }

    const query: any = { userId: user.id, status: 'OPEN' }
    if (accountLogin) query.accountLogin = accountLogin

    const openOrders = await Order.find(query)

    let totalFloatingPL = 0
    const contractSize = 100000

    for (const order of openOrders) {
      const priceData = prices[order.symbol]
      if (priceData === undefined) continue

      // Handle both formats: { bid, ask } or just a number
      let currentPrice: number
      if (typeof priceData === 'object' && priceData.bid !== undefined && priceData.ask !== undefined) {
        // Use bid for SELL orders, ask for BUY orders (closing price)
        currentPrice = order.type === 'BUY' ? priceData.bid : priceData.ask
      } else if (typeof priceData === 'number') {
        currentPrice = priceData
      } else {
        continue
      }

      order.currentPrice = currentPrice

      // Calculate floating P/L using the correct price
      // For BUY: profit when price goes up (use bid to close)
      // For SELL: profit when price goes down (use ask to close)
      const priceDiff = currentPrice - order.openPrice
      let profit = 0

      if (order.type === 'BUY') {
        profit = priceDiff * order.volume * contractSize
      } else {
        profit = -priceDiff * order.volume * contractSize
      }

      order.profit = profit - order.commission - order.swap
      await order.save()

      totalFloatingPL += order.profit
    }

    // Update account equity
    const accountQuery: any = { userId: user.id }
    if (accountLogin) accountQuery.accountLogin = accountLogin

    const accounts = await Account.find(accountQuery)
    for (const account of accounts) {
      const accountOrders = openOrders.filter(
        (o) => o.accountLogin === account.accountLogin
      )
      const accountFloatingPL = accountOrders.reduce(
        (sum, o) => sum + o.profit,
        0
      )
      account.equity = (account.balance || 0) + accountFloatingPL
      await account.save()
    }

    return NextResponse.json(
      {
        success: true,
        updated: openOrders.length,
        totalFloatingPL,
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error updating prices:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to update prices' },
      { status: 500 }
    )
  }
}


