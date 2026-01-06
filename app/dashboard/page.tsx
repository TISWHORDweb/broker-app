'use client'

import { useState, useEffect } from 'react'
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiBarChart2,
  FiArrowUpRight,
  FiArrowDownRight,
  FiEye,
  FiEyeOff
} from 'react-icons/fi'

interface DashboardStats {
  balance: number
  equity: number
  margin: number
  freeMargin: number
  profit: number
  openPositions: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    balance: 0,
    equity: 0,
    margin: 0,
    freeMargin: 0,
    profit: 0,
    openPositions: 0
  })
  const [showBalance, setShowBalance] = useState(true)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching dashboard data
    setTimeout(() => {
      setStats({
        balance: 10000.00,
        equity: 10250.50,
        margin: 500.00,
        freeMargin: 9750.50,
        profit: 250.50,
        openPositions: 3
      })
      setLoading(false)
    }, 1000)
  }, [])

  const statCards = [
    {
      title: 'Account Balance',
      value: showBalance ? `$${stats.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••',
      change: '+2.51%',
      changeType: 'positive' as const,
      icon: FiDollarSign,
      color: 'blue'
    },
    {
      title: 'Equity',
      value: showBalance ? `$${stats.equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••',
      change: '+2.51%',
      changeType: 'positive' as const,
      icon: FiTrendingUp,
      color: 'green'
    },
    {
      title: 'Margin Used',
      value: showBalance ? `$${stats.margin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••',
      change: '5.00%',
      changeType: 'neutral' as const,
      icon: FiBarChart2,
      color: 'purple'
    },
    {
      title: 'Free Margin',
      value: showBalance ? `$${stats.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••',
      change: '95.00%',
      changeType: 'neutral' as const,
      icon: FiTrendingDown,
      color: 'orange'
    }
  ]

  const recentTrades = [
    { pair: 'EUR/USD', type: 'Buy', volume: 0.10, openPrice: 1.0850, currentPrice: 1.0875, profit: 25.00, time: '2h ago' },
    { pair: 'GBP/USD', type: 'Sell', volume: 0.05, openPrice: 1.2650, currentPrice: 1.2635, profit: 7.50, time: '5h ago' },
    { pair: 'XAU/USD', type: 'Buy', volume: 0.01, openPrice: 2050.00, currentPrice: 2055.50, profit: 5.50, time: '1d ago' },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your trading overview.</p>
        </div>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {showBalance ? <FiEyeOff size={20} /> : <FiEye size={20} />}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${card.color}-100`}>
                  <Icon className={`text-${card.color}-500`} size={24} />
                </div>
                <span className={`text-sm font-semibold ${
                  card.changeType === 'positive' ? 'text-green-600' :
                  card.changeType === 'negative' ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  {card.change}
                </span>
              </div>
              <h3 className="text-sm text-gray-600 mb-2">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
          )
        })}
      </div>

      {/* Profit/Loss Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Open Positions</h2>
            <span className="text-sm text-gray-600">{stats.openPositions} active</span>
          </div>
          <div className="space-y-4">
            {recentTrades.map((trade, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    trade.type === 'Buy' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {trade.type === 'Buy' ? (
                      <FiArrowUpRight className="text-green-600" size={20} />
                    ) : (
                      <FiArrowDownRight className="text-red-600" size={20} />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{trade.pair}</p>
                    <p className="text-sm text-gray-600">
                      {trade.type} {trade.volume} lots @ {trade.openPrice}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{trade.currentPrice}</p>
                  <p className={`text-sm font-semibold ${
                    trade.profit >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">{trade.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">Total Profit/Loss</h3>
            <p className="text-4xl font-bold mb-2">
              {showBalance ? `$${stats.profit.toFixed(2)}` : '••••'}
            </p>
            <p className="text-blue-100 text-sm">+2.51% today</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn-primary text-left">
                Open New Position
              </button>
              <button className="w-full btn-secondary text-left">
                Deposit Funds
              </button>
              <button className="w-full btn-secondary text-left">
                Withdraw Funds
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Market Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['EUR/USD', 'GBP/USD', 'USD/JPY', 'XAU/USD', 'BTC/USD', 'SPX500'].map((pair) => (
            <div key={pair} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <p className="text-sm font-semibold text-gray-900 mb-1">{pair}</p>
              <p className="text-lg font-bold text-gray-900 mb-1">
                {pair.includes('XAU') ? '2,050.50' : pair.includes('BTC') ? '42,350' : pair.includes('SPX') ? '4,580' : '1.0850'}
              </p>
              <p className="text-xs text-green-600 font-semibold">+0.45%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

