'use client'

import { useState } from 'react'
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiBarChart2 } from 'react-icons/fi'

export default function TradingPage() {
  const [selectedPair, setSelectedPair] = useState('EUR/USD')
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy')
  const [volume, setVolume] = useState(0.01)
  const [leverage, setLeverage] = useState(100)

  const pairs = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'XAU/USD', 'BTC/USD', 'SPX500']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Trading Platform</h1>
        <p className="text-gray-600 mt-1">Execute trades and manage your positions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trading Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chart Placeholder */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 h-96">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">{selectedPair}</h2>
              <div className="flex items-center space-x-2">
                <span className="text-green-600 font-semibold">1.0850</span>
                <span className="text-green-600 text-sm">+0.45%</span>
              </div>
            </div>
            <div className="h-full bg-gray-50 rounded-lg flex items-center justify-center">
              <p className="text-gray-400">Trading Chart (Integrate TradingView or similar)</p>
            </div>
          </div>

          {/* Order Form */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Place Order</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => setOrderType('buy')}
                className={`p-4 rounded-xl font-semibold transition-all ${
                  orderType === 'buy'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FiTrendingUp className="inline mr-2" size={20} />
                Buy
              </button>
              <button
                onClick={() => setOrderType('sell')}
                className={`p-4 rounded-xl font-semibold transition-all ${
                  orderType === 'sell'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FiTrendingDown className="inline mr-2" size={20} />
                Sell
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Trading Pair</label>
                <select
                  value={selectedPair}
                  onChange={(e) => setSelectedPair(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {pairs.map((pair) => (
                    <option key={pair} value={pair}>{pair}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Volume (Lots)</label>
                <input
                  type="number"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  min="0.01"
                  step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Leverage</label>
                <select
                  value={leverage}
                  onChange={(e) => setLeverage(parseInt(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={50}>1:50</option>
                  <option value={100}>1:100</option>
                  <option value={200}>1:200</option>
                  <option value={500}>1:500</option>
                </select>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Margin Required:</span>
                  <span className="font-semibold">${(volume * 100000 / leverage).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Profit/Loss:</span>
                  <span className="font-semibold text-gray-900">$0.00</span>
                </div>
              </div>

              <button className="w-full btn-primary py-4 text-lg font-semibold">
                {orderType === 'buy' ? 'Open Buy Position' : 'Open Sell Position'}
              </button>
            </div>
          </div>
        </div>

        {/* Market Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Market Prices</h3>
            <div className="space-y-3">
              {pairs.map((pair) => (
                <div
                  key={pair}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedPair === pair ? 'bg-blue-50 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  onClick={() => setSelectedPair(pair)}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">{pair}</span>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        {pair.includes('XAU') ? '2,050.50' : pair.includes('BTC') ? '42,350' : pair.includes('SPX') ? '4,580' : '1.0850'}
                      </p>
                      <p className="text-sm text-green-600">+0.45%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Account Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Balance</span>
                <span className="font-semibold">$10,000.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Equity</span>
                <span className="font-semibold">$10,250.50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Margin Used</span>
                <span className="font-semibold">$500.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Free Margin</span>
                <span className="font-semibold text-green-600">$9,750.50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

