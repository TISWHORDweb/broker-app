'use client'

import { useState, useEffect } from 'react'
import { FiArrowUp, FiTrendingUp, FiPlus } from 'react-icons/fi'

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

export default function AccountsPage() {
  const [liveAccounts, setLiveAccounts] = useState<Account[]>([])
  const [demoAccounts, setDemoAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [accountType, setAccountType] = useState<'live' | 'demo'>('live')
  const [currency, setCurrency] = useState('USD')
  const [leverage, setLeverage] = useState('1:200')
  const [initialBalance, setInitialBalance] = useState(0)

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await fetch('/api/accounts')
      const data = await response.json()
      if (response.ok) {
        setLiveAccounts(data.accounts.filter((acc: Account) => acc.accountType === 'live'))
        setDemoAccounts(data.accounts.filter((acc: Account) => acc.accountType === 'demo'))
      }
    } catch (error) {
      console.error('Error fetching accounts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateAccount = async () => {
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accountType,
          currency,
          leverage,
          initialBalance: accountType === 'demo' ? (initialBalance || 10000) : initialBalance,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setShowCreateModal(false)
        fetchAccounts()
        // Reset form
        setCurrency('USD')
        setLeverage('1:200')
        setInitialBalance(0)
      } else {
        alert(data.message || 'Failed to create account')
      }
    } catch (error) {
      console.error('Error creating account:', error)
      alert('Failed to create account')
    }
  }

  const handleDeposit = (accountLogin: string) => {
    // Redirect to deposit page with account pre-selected
    window.location.href = `/dashboard/funds?account=${accountLogin}&type=deposit`
  }

  const handleTrade = (accountLogin: string) => {
    // Navigate to trading page with account selected
    window.location.href = `/dashboard/trading?account=${accountLogin}`
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Trading Accounts</h1>
        <p className="text-sm text-gray-600 mt-1">Manage your live and demo trading accounts</p>
      </div>

      {/* Live Accounts Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Live Accounts</h2>
          <button
            onClick={() => {
              setAccountType('live')
              setShowCreateModal(true)
            }}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
          >
            <FiPlus size={20} />
            <span>NEW LIVE ACCOUNT</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">ACCOUNT LOGIN</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">CURRENCY</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">BALANCE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">LEVERAGE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">SERVER</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">EQUITY</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">STATUS</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">ACTION</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {liveAccounts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                    No live accounts yet. Create your first live account to start trading.
                  </td>
                </tr>
              ) : (
                liveAccounts.map((account) => (
                  <tr key={account._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{account.accountLogin}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{account.currency}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{account.leverage}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{account.server}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {account.equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        account.status === 'active' ? 'bg-green-100 text-green-800' :
                        account.status === 'read-only' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {account.status.charAt(0).toUpperCase() + account.status.slice(1).replace('-', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleDeposit(account.accountLogin)}
                        className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center space-x-2"
                      >
                        <FiArrowUp size={16} />
                        <span>DEPOSIT</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Demo Accounts Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Demo Accounts</h2>
          <button
            onClick={() => {
              setAccountType('demo')
              setShowCreateModal(true)
            }}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
          >
            <FiPlus size={20} />
            <span>NEW DEMO ACCOUNT</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">ACCOUNT LOGIN</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">CURRENCY</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">BALANCE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">LEVERAGE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">SERVER</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">ACTION</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {demoAccounts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    No demo accounts yet. Create a demo account to practice trading.
                  </td>
                </tr>
              ) : (
                demoAccounts.map((account) => (
                  <tr key={account._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{account.accountLogin}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{account.currency}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{account.leverage}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{account.server}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleTrade(account.accountLogin)}
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
                      >
                        <FiTrendingUp size={16} />
                        <span>TRADE</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Account Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Create {accountType === 'live' ? 'Live' : 'Demo'} Account
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="JPY">JPY</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Leverage</label>
                <select
                  value={leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                >
                  <option value="1:50">1:50</option>
                  <option value="1:100">1:100</option>
                  <option value="1:200">1:200</option>
                  <option value="1:500">1:500</option>
                </select>
              </div>

              {accountType === 'demo' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Initial Balance (Default: $10,000)</label>
                  <input
                    type="number"
                    value={initialBalance || ''}
                    onChange={(e) => setInitialBalance(parseFloat(e.target.value) || 0)}
                    placeholder="10000"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateAccount}
                  className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Create Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

