import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { requireUser } from '@/lib/auth-utils'
import Order from '@/models/Order'

// GET - Get current prices for symbols and update open orders
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireUser()

    const { searchParams } = new URL(request.url)
    const symbols = searchParams.get('symbols')?.split(',') || []
    const accountLogin = searchParams.get('accountLogin')

    if (symbols.length === 0) {
      return NextResponse.json(
        { error: 'No symbols provided' },
        { status: 400 }
      )
    }

    // Fetch current prices from market data APIs
    const prices: Record<string, { bid: number; ask: number; price: number }> = {}

    for (const symbol of symbols) {
      try {
        // Try to get forex price
        if (symbol.includes('USD') || symbol.length === 6) {
          const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/USD`,
            { next: { revalidate: 1 } } // Cache for 1 second
          )
          if (response.ok) {
            const data = await response.json()
            const base = symbol.substring(0, 3)
            const quote = symbol.substring(3, 6)

            let rate = 1
            if (base === 'USD') {
              rate = data.rates[quote] || 1
            } else if (quote === 'USD') {
              rate = 1 / (data.rates[base] || 1)
            }

            const spread = rate * 0.0001 // 1 pip spread
            prices[symbol] = {
              bid: rate - spread / 2,
              ask: rate + spread / 2,
              price: rate,
            }
          }
        }
        // Try crypto prices
        else if (symbol.includes('BTC') || symbol.includes('ETH')) {
          const cryptoId = symbol.includes('BTC') ? 'bitcoin' : 'ethereum'
          const response = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoId}&vs_currencies=usd`,
            { next: { revalidate: 5 } }
          )
          if (response.ok) {
            const data = await response.json()
            const price = data[cryptoId]?.usd || 0
            const spread = price * 0.001 // 0.1% spread
            prices[symbol] = {
              bid: price - spread / 2,
              ask: price + spread / 2,
              price: price,
            }
          }
        }
      } catch (error) {
        console.error(`Error fetching price for ${symbol}:`, error)
        // Use fallback prices
        prices[symbol] = {
          bid: 1.0,
          ask: 1.0001,
          price: 1.0,
        }
      }
    }

    // Update open orders with current prices (for P/L calculation)
    if (accountLogin) {
      const query: any = { userId: user.id, accountLogin, status: 'OPEN' }
      const openOrders = await Order.find(query)

      for (const order of openOrders) {
        if (prices[order.symbol]) {
          order.currentPrice = prices[order.symbol].price
          
          // Calculate floating P/L
          const contractSize = 100000
          const priceDiff = order.currentPrice - order.openPrice
          let profit = 0
          
          if (order.type === 'BUY') {
            profit = priceDiff * order.volume * contractSize
          } else {
            profit = -priceDiff * order.volume * contractSize
          }
          
          order.profit = profit - order.commission - order.swap
          await order.save()
        }
      }
    }

    return NextResponse.json({ success: true, prices }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching prices:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to fetch prices' },
      { status: 500 }
    )
  }
}



