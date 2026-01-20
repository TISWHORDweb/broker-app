import { NextResponse } from 'next/server'

// Generate historical chart data for a symbol
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get('symbol') || 'EURUSD'
    const timeframe = searchParams.get('timeframe') || '1h' // 1h, 4h, 1d, 1w
    const limit = parseInt(searchParams.get('limit') || '100')

    // Calculate time intervals based on timeframe
    let intervalMinutes = 60 // 1 hour default
    if (timeframe === '15m') intervalMinutes = 15
    else if (timeframe === '30m') intervalMinutes = 30
    else if (timeframe === '1h') intervalMinutes = 60
    else if (timeframe === '4h') intervalMinutes = 240
    else if (timeframe === '1d') intervalMinutes = 1440
    else if (timeframe === '1w') intervalMinutes = 10080

    // Determine base price based on symbol
    let basePrice = 1.1000 // Default for EUR/USD
    if (symbol.includes('GBP')) basePrice = 1.2650
    else if (symbol.includes('JPY')) basePrice = 149.85
    else if (symbol.includes('AUD')) basePrice = 0.6580
    else if (symbol.includes('CAD')) basePrice = 1.3520
    else if (symbol.includes('CHF')) basePrice = 0.8800
    else if (symbol.includes('NZD')) basePrice = 0.6200
    else if (symbol.includes('BTC') || symbol.includes('BITCOIN')) basePrice = 45000
    else if (symbol.includes('ETH') || symbol.includes('ETHEREUM')) basePrice = 2500
    else if (symbol.includes('AAPL')) basePrice = 180
    else if (symbol.includes('GOOGL')) basePrice = 140
    else if (symbol.includes('MSFT')) basePrice = 380
    else if (symbol.includes('TSLA')) basePrice = 250

    // Generate realistic chart data with trend
    const chartData = []
    const now = new Date()
    let currentPrice = basePrice
    let trend = (Math.random() - 0.5) * 0.0001 // Small trend component

    for (let i = limit - 1; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * intervalMinutes * 60 * 1000)
      
      // Generate OHLC data with realistic price movement
      const volatility = symbol.includes('BTC') || symbol.includes('ETH') ? 0.02 : 
                        symbol.includes('USD') || symbol.length === 6 ? 0.0003 : 0.01
      
      const open = currentPrice
      const randomWalk = (Math.random() - 0.5) * volatility * 2
      const change = randomWalk + trend
      const high = open + Math.abs(change) + Math.random() * volatility * 0.5
      const low = open - Math.abs(change) - Math.random() * volatility * 0.5
      const close = open + change
      const volume = Math.floor(Math.random() * 200000) + 100000

      // Update trend slightly (mean reversion)
      trend = trend * 0.95 + (Math.random() - 0.5) * 0.00001

      chartData.push({
        time: timestamp.toISOString(),
        timestamp: timestamp.getTime(),
        open: parseFloat(open.toFixed(symbol.includes('USD') || symbol.length === 6 ? 5 : 2)),
        high: parseFloat(high.toFixed(symbol.includes('USD') || symbol.length === 6 ? 5 : 2)),
        low: parseFloat(low.toFixed(symbol.includes('USD') || symbol.length === 6 ? 5 : 2)),
        close: parseFloat(close.toFixed(symbol.includes('USD') || symbol.length === 6 ? 5 : 2)),
        volume: volume,
      })

      currentPrice = close // Next candle starts where previous closed
    }

    return NextResponse.json({ 
      success: true, 
      symbol,
      timeframe,
      data: chartData 
    }, { status: 200 })
  } catch (error: any) {
    console.error('Error generating chart data:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate chart data' },
      { status: 500 }
    )
  }
}

