'use client'

import { useEffect, useState } from 'react'
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi'

interface MarketData {
  symbol: string
  price: string
  change: number
  changePercent: number
}

export default function MarketTicker() {
  const [markets, setMarkets] = useState<MarketData[]>([
    { symbol: 'EUR/USD', price: '1.0850', change: 0.0045, changePercent: 0.42 },
    { symbol: 'GBP/USD', price: '1.2650', change: -0.0023, changePercent: -0.18 },
    { symbol: 'USD/JPY', price: '149.85', change: 0.35, changePercent: 0.23 },
    { symbol: 'AUD/USD', price: '0.6580', change: 0.0012, changePercent: 0.18 },
    { symbol: 'USD/CAD', price: '1.3520', change: -0.0015, changePercent: -0.11 },
    { symbol: 'XAU/USD', price: '2,050.50', change: 8.50, changePercent: 0.42 },
    { symbol: 'XAG/USD', price: '24.35', change: -0.15, changePercent: -0.61 },
    { symbol: 'BTC/USD', price: '42,350', change: 850, changePercent: 2.05 },
    { symbol: 'ETH/USD', price: '2,580', change: 45, changePercent: 1.77 },
    { symbol: 'SPX500', price: '4,580.25', change: 12.50, changePercent: 0.27 },
    { symbol: 'NAS100', price: '15,420.80', change: 85.30, changePercent: 0.56 },
    { symbol: 'UK100', price: '7,650.40', change: -25.60, changePercent: -0.33 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets(prevMarkets => 
        prevMarkets.map(market => {
          const randomChange = (Math.random() - 0.5) * 0.02
          const newPrice = parseFloat(market.price.replace(/,/g, '')) * (1 + randomChange)
          const change = newPrice - parseFloat(market.price.replace(/,/g, ''))
          const changePercent = (change / parseFloat(market.price.replace(/,/g, ''))) * 100
          
          return {
            ...market,
            price: newPrice.toFixed(market.symbol.includes('XAU') || market.symbol.includes('XAG') ? 2 : market.symbol.includes('BTC') || market.symbol.includes('ETH') ? 0 : market.symbol.includes('SPX') || market.symbol.includes('NAS') || market.symbol.includes('UK') ? 2 : 4).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
            change: change,
            changePercent: changePercent
          }
        })
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-gray-900 text-white py-4 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-blue-900/20 to-gray-900"></div>
        <div className="relative overflow-hidden">
          <div className="flex items-center space-x-8 market-ticker-scroll">
            {markets.map((market, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 min-w-[200px] px-4 py-2 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10 flex-shrink-0"
              >
                <div>
                  <div className="text-sm font-semibold text-gray-300">{market.symbol}</div>
                  <div className="text-lg font-bold">{market.price}</div>
                </div>
                <div className={`flex items-center space-x-1 ${market.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {market.change >= 0 ? (
                    <FiTrendingUp size={20} />
                  ) : (
                    <FiTrendingDown size={20} />
                  )}
                  <div className="text-sm font-semibold">
                    {market.change >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {markets.map((market, index) => (
              <div
                key={`duplicate-${index}`}
                className="flex items-center space-x-3 min-w-[200px] px-4 py-2 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10 flex-shrink-0"
              >
                <div>
                  <div className="text-sm font-semibold text-gray-300">{market.symbol}</div>
                  <div className="text-lg font-bold">{market.price}</div>
                </div>
                <div className={`flex items-center space-x-1 ${market.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {market.change >= 0 ? (
                    <FiTrendingUp size={20} />
                  ) : (
                    <FiTrendingDown size={20} />
                  )}
                  <div className="text-sm font-semibold">
                    {market.change >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
  )
}

