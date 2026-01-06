'use client'

import { FiTrendingUp, FiTrendingDown, FiBarChart2, FiFileText } from 'react-icons/fi'

export default function MarketAnalysisPage() {
  const marketData = [
    { pair: 'EUR/USD', price: 1.0850, change: 0.45, trend: 'up', analysis: 'Bullish momentum continues' },
    { pair: 'GBP/USD', price: 1.2650, change: -0.32, trend: 'down', analysis: 'Bearish pressure building' },
    { pair: 'USD/JPY', price: 149.50, change: 0.78, trend: 'up', analysis: 'Strong upward trend' },
    { pair: 'XAU/USD', price: 2050.50, change: 1.25, trend: 'up', analysis: 'Gold breaking resistance' },
    { pair: 'BTC/USD', price: 42350, change: 2.45, trend: 'up', analysis: 'Bitcoin rally continues' },
    { pair: 'SPX500', price: 4580, change: 0.89, trend: 'up', analysis: 'Stock market gains' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Market Analysis</h1>
        <p className="text-gray-600 mt-1">Real-time market insights and analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {marketData.map((market, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    market.trend === 'up' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {market.trend === 'up' ? (
                      <FiTrendingUp className="text-green-600" size={24} />
                    ) : (
                      <FiTrendingDown className="text-red-600" size={24} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{market.pair}</h3>
                    <p className="text-sm text-gray-600">{market.analysis}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">{market.price}</p>
                  <p className={`text-sm font-semibold ${
                    market.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {market.change >= 0 ? '+' : ''}{market.change}%
                  </p>
                </div>
              </div>
              <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Chart for {market.pair}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Market Overview</h3>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm font-semibold text-green-800">Bullish Markets</p>
                <p className="text-2xl font-bold text-green-600">5</p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-sm font-semibold text-red-800">Bearish Markets</p>
                <p className="text-2xl font-bold text-red-600">1</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Latest Reports</h3>
            <div className="space-y-3">
              {['Daily Market Report', 'Weekly Analysis', 'Economic Calendar'].map((report, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                  <div className="flex items-center space-x-3">
                    <FiFileText className="text-blue-500" size={20} />
                    <span className="font-semibold text-gray-900">{report}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

