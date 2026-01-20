'use client'

import { useState, useEffect } from 'react'
import { FiFilter, FiDownload, FiTrendingUp, FiTrendingDown } from 'react-icons/fi'
import { formatPrice } from '@/lib/trading-utils'

interface Order {
  _id: string
  accountLogin: string
  symbol: string
  type: 'BUY' | 'SELL'
  volume: number
  openPrice: number
  closePrice?: number
  profitLoss?: number
  profit?: number
  commission?: number
  swap?: number
  status: 'CLOSED'
  openTime: string
  closeTime?: string
}

interface Account {
  _id: string
  accountLogin: string
  accountType: 'live' | 'demo'
  currency: string
}

// Convert symbol format (EURUSD -> EUR/USD)
const formatSymbol = (symbol: string): string => {
  if (symbol.length === 6 && !symbol.includes('/')) {
    return `${symbol.substring(0, 3)}/${symbol.substring(3, 6)}`
  }
  return symbol
}

export default function TradingHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<string>('')
  const [accountTypeFilter, setAccountTypeFilter] = useState<'all' | 'live' | 'demo'>('all')
  const [loading, setLoading] = useState(true)
  const [filterType, setFilterType] = useState<'all' | 'BUY' | 'SELL'>('all')
  const [dateRange, setDateRange] = useState<'all' | 'today' | 'week' | 'month'>('all')

  useEffect(() => {
    fetchAccounts()
  }, [])

  useEffect(() => {
    if (accounts.length > 0) {
      if (!selectedAccount && accounts.length > 0) {
        setSelectedAccount('all')
      }
      fetchOrders()
    }
  }, [selectedAccount, filterType, dateRange, accountTypeFilter, accounts])

  const fetchAccounts = async () => {
    try {
      const response = await fetch('/api/accounts', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok && data.accounts) {
        // Show both live and demo accounts
        setAccounts(data.accounts)
        if (data.accounts.length > 0 && !selectedAccount) {
          setSelectedAccount('all')
        }
      }
    } catch (error) {
      console.error('Error fetching accounts:', error)
    }
  }

  const fetchOrders = async () => {
    try {
      let url = '/api/trading/orders?status=CLOSED&limit=100'
      if (selectedAccount && selectedAccount !== 'all') {
        url += `&accountLogin=${selectedAccount}`
      }
      // Add account type filter
      if (accountTypeFilter !== 'all') {
        url += `&accountType=${accountTypeFilter}`
      }

      const response = await fetch(url, { cache: 'no-store' })
      const data = await response.json()
      if (response.ok && data.orders) {
        let filteredOrders = data.orders as Order[]

        // Filter by type
        if (filterType !== 'all') {
          filteredOrders = filteredOrders.filter((order) => order.type === filterType)
        }

        // Filter by date range
        if (dateRange !== 'all') {
          const now = new Date()
          const startDate = new Date()
          if (dateRange === 'today') {
            startDate.setHours(0, 0, 0, 0)
          } else if (dateRange === 'week') {
            startDate.setDate(now.getDate() - 7)
          } else if (dateRange === 'month') {
            startDate.setMonth(now.getMonth() - 1)
          }

          filteredOrders = filteredOrders.filter((order) => {
            if (!order.closeTime) return false
            const closeDate = new Date(order.closeTime)
            return closeDate >= startDate
          })
        }

        // Sort by close time (newest first)
        filteredOrders.sort((a, b) => {
          const dateA = a.closeTime ? new Date(a.closeTime).getTime() : 0
          const dateB = b.closeTime ? new Date(b.closeTime).getTime() : 0
          return dateB - dateA
        })

        setOrders(filteredOrders)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = () => {
    const totalTrades = orders.length
    const profitValue = (order: Order) => order.profitLoss ?? order.profit ?? 0
    const winningTrades = orders.filter((order) => profitValue(order) > 0).length
    const losingTrades = orders.filter((order) => profitValue(order) < 0).length
    const totalProfit = orders.reduce((sum, order) => sum + profitValue(order), 0)
    const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0

    return {
      totalTrades,
      winningTrades,
      losingTrades,
      totalProfit,
      winRate,
    }
  }

  const stats = calculateStats()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trading History</h1>
          <p className="text-gray-600 mt-1">View all your closed trading positions</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
            <FiDownload className="mr-2" size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Total Trades</p>
          <p className="text-2xl font-bold text-gray-900">{stats.totalTrades}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Winning Trades</p>
          <p className="text-2xl font-bold text-green-600">{stats.winningTrades}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Losing Trades</p>
          <p className="text-2xl font-bold text-red-600">{stats.losingTrades}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Win Rate</p>
          <p className="text-2xl font-bold text-gray-900">{stats.winRate.toFixed(1)}%</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Total P/L</p>
          <p className={`text-2xl font-bold ${stats.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${stats.totalProfit.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Account Type</label>
            <select
              value={accountTypeFilter}
              onChange={(e) => setAccountTypeFilter(e.target.value as 'all' | 'live' | 'demo')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
            >
              <option value="all">All Types</option>
              <option value="live">Live Accounts</option>
              <option value="demo">Demo Accounts</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Account</label>
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
            >
              <option value="all">All Accounts</option>
              {accounts
                .filter((acc) => accountTypeFilter === 'all' || acc.accountType === accountTypeFilter)
                .map((acc) => (
                  <option key={acc._id} value={acc.accountLogin}>
                    {acc.accountLogin} ({acc.currency}) - {acc.accountType === 'live' ? 'LIVE' : 'DEMO'}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
            >
              <option value="all">All Types</option>
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Account</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Symbol</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Type</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Volume</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Open Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Close Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Commission</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Swap</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Profit/Loss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-8 text-center text-gray-500 text-sm">
                    No closed trades found
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {order.closeTime ? new Date(order.closeTime).toLocaleString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.accountLogin}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {formatSymbol(order.symbol)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold ${
                        order.type === 'BUY'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {order.type === 'BUY' ? (
                          <FiTrendingUp className="mr-1" size={12} />
                        ) : (
                          <FiTrendingDown className="mr-1" size={12} />
                        )}
                        {order.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.volume}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatPrice(order.symbol, order.openPrice)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {order.closePrice ? formatPrice(order.symbol, order.closePrice) : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      ${(order.commission || 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      ${(order.swap || 0).toFixed(2)}
                    </td>
                    <td className={`px-6 py-4 text-sm font-semibold ${
                      (order.profitLoss || order.profit || 0) >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      ${((order.profitLoss || order.profit || 0)).toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


