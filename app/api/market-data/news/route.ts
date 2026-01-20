import { NextResponse } from 'next/server'

// Market news API - Using free news sources
export async function GET(request: Request) {
  try {
    // Using NewsAPI free tier or alternative
    // For demo, we'll return curated market news
    const news = [
      {
        id: 1,
        title: 'Federal Reserve Holds Interest Rates Steady',
        summary: 'The Fed maintains current rates, signaling cautious approach to monetary policy.',
        source: 'Financial Times',
        category: 'Central Banks',
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        sentiment: 'neutral',
      },
      {
        id: 2,
        title: 'EUR/USD Reaches New Monthly High',
        summary: 'Euro strengthens against dollar amid positive economic data from Eurozone.',
        source: 'Bloomberg',
        category: 'Forex',
        publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        sentiment: 'bullish',
      },
      {
        id: 3,
        title: 'Bitcoin Surges Past $45,000',
        summary: 'Cryptocurrency markets see significant gains as institutional adoption increases.',
        source: 'CoinDesk',
        category: 'Crypto',
        publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        sentiment: 'bullish',
      },
      {
        id: 4,
        title: 'Oil Prices Decline on Inventory Concerns',
        summary: 'Crude oil futures drop as inventory levels exceed expectations.',
        source: 'Reuters',
        category: 'Commodities',
        publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        sentiment: 'bearish',
      },
      {
        id: 5,
        title: 'Tech Stocks Rally on AI Optimism',
        summary: 'Major tech companies see gains following positive AI sector developments.',
        source: 'CNBC',
        category: 'Stocks',
        publishedAt: new Date(Date.now() - 15 * 60 * 60 * 1000).toISOString(),
        sentiment: 'bullish',
      },
    ]

    return NextResponse.json({ success: true, news }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching market news:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch market news' },
      { status: 500 }
    )
  }
}



