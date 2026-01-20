import { NextResponse } from 'next/server'

// Free Crypto API - CoinGecko (no API key needed for basic usage)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const ids = searchParams.get('ids') || 'bitcoin,ethereum,binancecoin,cardano,solana,ripple,polkadot,dogecoin'

    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true`,
      {
        next: { revalidate: 30 } // Cache for 30 seconds
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch crypto data')
    }

    const data = await response.json()
    
    const cryptoData = Object.entries(data).map(([id, info]: [string, any]) => {
      const symbol = id.toUpperCase()
      const price = info.usd || 0
      const change = info.usd_24h_change || 0
      const volume = info.usd_24h_vol || 0

      return {
        symbol: symbol === 'BINANCECOIN' ? 'BNB' : symbol,
        name: id.charAt(0).toUpperCase() + id.slice(1),
        price: price.toFixed(2),
        change: change.toFixed(2),
        changePercent: change,
        high: (price * 1.02).toFixed(2),
        low: (price * 0.98).toFixed(2),
        volume: volume,
        timestamp: new Date().toISOString(),
      }
    })

    return NextResponse.json({ success: true, data: cryptoData }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching crypto data:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch crypto data' },
      { status: 500 }
    )
  }
}



