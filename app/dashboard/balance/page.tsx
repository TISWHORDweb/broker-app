'use client'

import { useState, useEffect } from 'react'
import { FiDollarSign, FiTrendingUp, FiTrendingDown, FiEye, FiEyeOff, FiCreditCard, FiBarChart2 } from 'react-icons/fi'

interface Account {
  _id: string
  accountLogin: string
  accountType: 'live' | 'demo'
  currency: string
  balance: number
  equity: number
  leverage: string
  server: string
  status: 'active' | 'read-only' | 'suspended'
}

interface Transaction {
  _id: string
  type: 'deposit' | 'withdrawal'
  amount: number
  currency: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  createdAt: string
}

export default function BalancePage() {
  const [showBalance, setShowBalance] = useState(true)
  const [accounts, setAccounts] = useState<Account[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [accountTypeFilter, setAccountTypeFilter] = useState<'live' | 'demo'>('live')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch accounts
      const accountsResponse = await fetch('/api/accounts', { cache: 'no-store' })
      const accountsData = await accountsResponse.json()
      
      if (accountsResponse.ok) {
        // Get all accounts (both live and demo)
        setAccounts(accountsData.accounts)
      }

      // Fetch recent transactions
      const transactionsResponse = await fetch('/api/transactions', { cache: 'no-store' })
      const transactionsData = await transactionsResponse.json()
      
      if (transactionsResponse.ok) {
        // Get last 5 transactions
        setTransactions(transactionsData.transactions.slice(0, 5) || [])
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  // Filter accounts by type
  const filteredAccounts = accounts.filter(acc => acc.accountType === accountTypeFilter)
  const totalBalance = filteredAccounts.reduce((sum, acc) => sum + (acc.balance || 0), 0)
  const totalEquity = filteredAccounts.reduce((sum, acc) => sum + (acc.equity || 0), 0)
  const totalMargin = filteredAccounts.reduce((sum, acc) => sum + (Math.abs(acc.balance - acc.equity) || 0), 0)
  const freeMargin = totalEquity - totalMargin
  const marginLevel = totalMargin > 0 ? (totalEquity / totalMargin) * 100 : 0

  // Calculate pending deposits/withdrawals
  const pendingDeposits = transactions
    .filter(t => t.type === 'deposit' && t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const pendingWithdrawals = transactions
    .filter(t => t.type === 'withdrawal' && t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Account Balance</h1>
          <p className="text-gray-600 mt-1">View your account balance and margin information</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={accountTypeFilter}
            onChange={(e) => setAccountTypeFilter(e.target.value as 'live' | 'demo')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
          >
            <option value="live">Live Accounts</option>
            <option value="demo">Demo Accounts</option>
          </select>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {showBalance ? <FiEyeOff size={20} /> : <FiEye size={20} />}
          </button>
        </div>
      </div>

      {/* Main Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiDollarSign size={24} />
            <span className="text-blue-100 text-sm">Total Balance</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
          </p>
          <p className="text-sm text-blue-100 mt-2">{filteredAccounts.length} {accountTypeFilter === 'live' ? 'Live' : 'Demo'} Account{filteredAccounts.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiTrendingUp size={24} />
            <span className="text-green-100 text-sm">Total Equity</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${totalEquity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
          </p>
          <p className="text-sm text-green-100 mt-2">Balance + Floating P/L</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiDollarSign size={24} />
            <span className="text-purple-100 text-sm">Margin Used</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${totalMargin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
          </p>
          <p className="text-sm text-purple-100 mt-2">Total Margin</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiTrendingDown size={24} />
            <span className="text-orange-100 text-sm">Free Margin</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
          </p>
          <p className="text-sm text-orange-100 mt-2">Available for Trading</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Detailed Balance Information */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Detailed Balance Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Account Balance</p>
                <p className="text-2xl font-bold text-gray-900">
                  {showBalance ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
                </p>
                <p className="text-sm text-gray-500 mt-1">Total balance across all {accountTypeFilter === 'live' ? 'live' : 'demo'} accounts</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Equity</p>
                <p className="text-2xl font-bold text-gray-900">
                  {showBalance ? `$${totalEquity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
                </p>
                <p className="text-sm text-gray-500 mt-1">Balance + Floating P/L</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Margin Level</p>
                <p className={`text-2xl font-bold ${marginLevel >= 100 ? 'text-green-600' : marginLevel >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {showBalance ? `${marginLevel.toFixed(2)}%` : '••••'}
                </p>
                <p className="text-sm text-gray-500 mt-1">Equity / Margin × 100</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Free Margin</p>
                <p className="text-2xl font-bold text-gray-900">
                  {showBalance ? `$${freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
                </p>
                <p className="text-sm text-gray-500 mt-1">Equity - Margin Used</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Transactions & Metrics */}
        <div className="space-y-6">
          {/* Pending Transactions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <FiBarChart2 className="mr-2" size={20} />
              Pending Transactions
            </h3>
            <div className="space-y-3">
              {pendingDeposits > 0 && (
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-xs text-gray-600">Pending Deposits</p>
                  <p className="text-lg font-bold text-green-600">
                    +${pendingDeposits.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              )}
              {pendingWithdrawals > 0 && (
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-xs text-gray-600">Pending Withdrawals</p>
                  <p className="text-lg font-bold text-red-600">
                    -${pendingWithdrawals.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              )}
              {pendingDeposits === 0 && pendingWithdrawals === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No pending transactions</p>
              )}
            </div>
          </div>

          {/* Account Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <FiCreditCard className="mr-2" size={20} />
              Account Summary
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{accountTypeFilter === 'live' ? 'Live' : 'Demo'} Accounts:</span>
                <span className="font-semibold text-gray-900">{filteredAccounts.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Active Accounts:</span>
                <span className="font-semibold text-gray-900">
                  {filteredAccounts.filter(acc => acc.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Transactions:</span>
                <span className="font-semibold text-gray-900">{transactions.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accounts List */}
      {filteredAccounts.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{accountTypeFilter === 'live' ? 'Live' : 'Demo'} Accounts Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Account</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Balance</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Equity</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Margin</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAccounts.map((account) => {
                  const margin = Math.abs(account.balance - account.equity)
                  const freeMargin = account.equity - margin
                  return (
                    <tr key={account._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{account.accountLogin}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {showBalance ? `${account.currency} ${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {showBalance ? `${account.currency} ${account.equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {showBalance ? `${account.currency} ${freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••'}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          account.status === 'active' ? 'bg-green-100 text-green-800' :
                          account.status === 'read-only' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {account.status.charAt(0).toUpperCase() + account.status.slice(1).replace('-', ' ')}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
