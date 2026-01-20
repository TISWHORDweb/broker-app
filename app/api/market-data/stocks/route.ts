import { NextResponse } from 'next/server'

// Free Stock API - Using Yahoo Finance via yfinance alternative or Alpha Vantage free tier
// For now, using a combination of free APIs
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbols = searchParams.get('symbols') || 'AAPL,GOOGL,MSFT,AMZN,TSLA,META,NVDA'

    // Using Alpha Vantage free tier (500 calls/day) or fallback to mock data
    // Note: In production, you'd want to use a proper API key
    const symbolsList = symbols.split(',')
    
    // For demo purposes, we'll use ExchangeRate-API pattern with stock-like data
    // In production, integrate with Alpha Vantage or IEX Cloud
    const stocksData = symbolsList.map((symbol: string) => {
      // Simulate stock prices (in production, fetch from real API)
      const basePrice = 100 + Math.random() * 200
      const change = (Math.random() - 0.5) * 5 // -2.5% to +2.5%

      return {
        symbol: symbol.trim(),
        price: basePrice.toFixed(2),
        change: change.toFixed(2),
        changePercent: change,
        high: (basePrice * 1.01).toFixed(2),
        low: (basePrice * 0.99).toFixed(2),
        volume: Math.floor(Math.random() * 10000000) + 1000000,
        timestamp: new Date().toISOString(),
      }
    })

    return NextResponse.json({ success: true, data: stocksData }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching stocks data:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch stocks data' },
      { status: 500 }
    )
  }
}



