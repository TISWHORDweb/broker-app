import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { requireUser } from '@/lib/auth-utils'
import Account from '@/models/Account'
import Order from '@/models/Order'

// GET - Get account summary with real-time calculations
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireUser()

    const { searchParams } = new URL(request.url)
    const accountLogin = searchParams.get('accountLogin')

    // Get account(s)
    const accountQuery: any = { userId: user.id }
    if (accountLogin) accountQuery.accountLogin = accountLogin

    const accounts = await Account.find(accountQuery).lean()
    
    if (accounts.length === 0) {
      return NextResponse.json(
        { error: 'No accounts found' },
        { status: 404 }
      )
    }

    // Calculate summary for each account
    const summaries = await Promise.all(
      accounts.map(async (account: any) => {
        const openOrders = await Order.find({
          userId: user.id,
          accountLogin: account.accountLogin,
          status: 'OPEN',
        }).lean()

        const leverage = parseInt(account.leverage.split(':')[1]) || 200
        const contractSize = 100000

        // Calculate used margin
        const usedMargin = openOrders.reduce((sum: number, order: any) => {
          return sum + (order.volume * contractSize * order.openPrice) / leverage
        }, 0)

        // Calculate floating P/L (this would be calculated with current market prices)
        // For now, using openPrice as currentPrice
        const floatingPL = openOrders.reduce((sum: number, order: any) => {
          const priceDiff = order.currentPrice - order.openPrice
          let profit = 0
          if (order.type === 'BUY') {
            profit = priceDiff * order.volume * contractSize
          } else {
            profit = -priceDiff * order.volume * contractSize
          }
          profit = profit - order.commission - order.swap
          return sum + profit
        }, 0)

        const balance = account.balance || 0
        const equity = balance + floatingPL
        const freeMargin = equity - usedMargin
        const marginLevel = usedMargin > 0 ? (equity / usedMargin) * 100 : 0

        return {
          accountLogin: account.accountLogin,
          balance,
          equity,
          credit: 0, // Can be added to account model
          margin: usedMargin,
          freeMargin,
          marginLevel,
          floatingPL,
          openOrders: openOrders.length,
        }
      })
    )

    // If single account requested, return single summary
    if (accountLogin) {
      return NextResponse.json(
        { success: true, summary: summaries[0] },
        { status: 200 }
      )
    }

    // Aggregate all accounts
    const totalSummary = summaries.reduce(
      (acc, summary) => ({
        balance: acc.balance + summary.balance,
        equity: acc.equity + summary.equity,
        credit: acc.credit + summary.credit,
        margin: acc.margin + summary.margin,
        freeMargin: acc.freeMargin + summary.freeMargin,
        floatingPL: acc.floatingPL + summary.floatingPL,
        openOrders: acc.openOrders + summary.openOrders,
        marginLevel: 0, // Will be calculated after
      }),
      {
        balance: 0,
        equity: 0,
        credit: 0,
        margin: 0,
        freeMargin: 0,
        floatingPL: 0,
        openOrders: 0,
        marginLevel: 0,
      }
    )

    totalSummary.marginLevel =
      totalSummary.margin > 0
        ? (totalSummary.equity / totalSummary.margin) * 100
        : 0

    return NextResponse.json(
      { success: true, summary: totalSummary, accounts: summaries },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error fetching account summary:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to fetch account summary' },
      { status: 500 }
    )
  }
}

