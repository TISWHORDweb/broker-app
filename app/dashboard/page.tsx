'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiBarChart2,
  FiArrowUpRight,
  FiArrowDownRight,
  FiEye,
  FiEyeOff,
  FiArrowRight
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
  const router = useRouter()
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
  const [userRole, setUserRole] = useState<string>('user')

  useEffect(() => {
    // Check if user is superadmin and redirect
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          const role = data.user.role || 'user'
          setUserRole(role)
          if (role === 'superadmin' || role === 'admin') {
            router.push('/dashboard/admin-dashboard')
          }
        }
      })
      .catch(err => console.error('Error checking user role:', err))
  }, [router])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  // Refresh positions periodically
  useEffect(() => {
    const interval = setInterval(() => {
      fetchOpenPositions()
    }, 5000) // Refresh every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Fetch user accounts to calculate stats
      const accountsResponse = await fetch('/api/accounts')
      const accountsData = await accountsResponse.json()
      
      if (accountsResponse.ok && accountsData.accounts.length > 0) {
        // Calculate totals from LIVE accounts only (exclude demo accounts)
        const liveAccounts = accountsData.accounts.filter((acc: any) => acc.accountType === 'live')
        const totalBalance = liveAccounts.reduce((sum: number, acc: any) => sum + (acc.balance || 0), 0)
        const totalEquity = liveAccounts.reduce((sum: number, acc: any) => sum + (acc.equity || 0), 0)
        const totalMargin = liveAccounts.reduce((sum: number, acc: any) => sum + (Math.abs(acc.balance - acc.equity) || 0), 0)
        const totalProfit = totalEquity - totalBalance
        const freeMargin = totalEquity - totalMargin

        setStats({
          balance: totalBalance,
          equity: totalEquity,
          margin: totalMargin,
          freeMargin: freeMargin,
          profit: totalProfit,
          openPositions: 0 // This would come from positions API
        })
      } else {
        // Default values if no accounts
        setStats({
          balance: 0,
          equity: 0,
          margin: 0,
          freeMargin: 0,
          profit: 0,
          openPositions: 0
        })
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setStats({
        balance: 0,
        equity: 0,
        margin: 0,
        freeMargin: 0,
        profit: 0,
        openPositions: 0
      })
    } finally {
      setLoading(false)
    }
  }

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

  const [recentTrades, setRecentTrades] = useState<any[]>([])
  const [marketData, setMarketData] = useState<any>({})

  useEffect(() => {
    fetchMarketData()
    fetchOpenPositions()
  }, [])

  const fetchOpenPositions = async () => {
    try {
      // Fetch only LIVE account open orders (exclude demo accounts)
      const response = await fetch('/api/trading/orders?status=OPEN&accountType=live', {
        cache: 'no-store',
      })
      const data = await response.json()
      if (response.ok && data.success && data.orders) {
        // Transform orders to match the dashboard format
        const positions = data.orders.map((order: any) => ({
          id: order._id,
          pair: order.symbol,
          type: order.type,
          volume: order.volume,
          openPrice: order.openPrice,
          currentPrice: order.currentPrice || order.openPrice,
          profit: order.profit || 0,
          time: new Date(order.openTime).toLocaleString(),
          accountLogin: order.accountLogin,
        }))
        // Show only first 3 positions on dashboard (live accounts only)
        setRecentTrades(positions.slice(0, 3))
        // Update open positions count with total (live accounts only)
        setStats(prev => ({ ...prev, openPositions: positions.length }))
      } else {
        setRecentTrades([])
        setStats(prev => ({ ...prev, openPositions: 0 }))
      }
    } catch (error) {
      console.error('Error fetching open positions:', error)
      setRecentTrades([])
      setStats(prev => ({ ...prev, openPositions: 0 }))
    }
  }

  const fetchMarketData = async () => {
    try {
      const response = await fetch('/api/market-data')
      const data = await response.json()
      if (response.ok) {
        setMarketData(data.markets || {})
      }
    } catch (error) {
      console.error('Error fetching market data:', error)
    }
  }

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
                  card.changeType === 'positive' ? 'text-green-600' : 'text-gray-600'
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
            {recentTrades.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>No open positions</p>
                <p className="text-sm mt-2">Start trading to see your positions here</p>
              </div>
            ) : (
              <>
                {recentTrades.map((trade) => (
                <div
                  key={trade.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      trade.type === 'BUY' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {trade.type === 'BUY' ? (
                        <FiArrowUpRight className="text-green-600" size={20} />
                      ) : (
                        <FiArrowDownRight className="text-red-600" size={20} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{trade.pair}</p>
                      <p className="text-sm text-gray-600">
                        {trade.type} {trade.volume} lots @ {typeof trade.openPrice === 'number' ? trade.openPrice.toFixed(5) : trade.openPrice}
                      </p>
                      <p className="text-xs text-gray-500">Account: {trade.accountLogin}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{typeof trade.currentPrice === 'number' ? trade.currentPrice.toFixed(5) : trade.currentPrice}</p>
                    <p className={`text-sm font-semibold ${
                      trade.profit >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">{trade.time}</p>
                  </div>
                </div>
                ))}
                {stats.openPositions > 3 && (
                  <div className="pt-4 border-t border-gray-200">
                    <button
                      onClick={() => router.push('/dashboard/trading')}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                    >
                      <span>View All Positions ({stats.openPositions})</span>
                      <FiArrowRight size={18} />
                    </button>
                  </div>
                )}
              </>
            )}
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
          {Array.isArray(marketData) && marketData.length > 0 ? (
            marketData.slice(0, 6).map((data: any) => (
              <div key={data.symbol} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                <p className="text-sm font-semibold text-gray-900 mb-1">{data.symbol}</p>
                <p className="text-lg font-bold text-gray-900 mb-1">
                  {typeof data.price === 'string' ? data.price : data.price?.toLocaleString() || 'N/A'}
                </p>
                <p className={`text-xs font-semibold ${(data.changePercent || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {(data.changePercent || 0) >= 0 ? '+' : ''}{(data.changePercent || 0).toFixed(2)}%
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-6 text-center text-gray-500 py-8">Loading market data...</div>
          )}
        </div>
      </div>
    </div>
  )
}




