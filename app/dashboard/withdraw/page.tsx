'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiArrowDown, FiDollarSign, FiCreditCard } from 'react-icons/fi'
import { toast } from '@/components/Toast'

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

export default function WithdrawPage() {
  const router = useRouter()
  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<string>('')
  const [withdrawAmount, setWithdrawAmount] = useState(0)
  const [walletAddress, setWalletAddress] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await fetch('/api/accounts', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        // Only show live accounts for withdrawals
        const liveAccounts = data.accounts.filter((acc: Account) => acc.accountType === 'live')
        setAccounts(liveAccounts)
        if (liveAccounts.length > 0) {
          setSelectedAccount(liveAccounts[0].accountLogin)
        }
      }
    } catch (error) {
      console.error('Error fetching accounts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleWithdraw = async () => {
    if (!selectedAccount || !withdrawAmount || withdrawAmount <= 0) {
      toast.error('Please select an account and enter a valid withdrawal amount')
      return
    }

    const selectedAccountData = accounts.find(acc => acc.accountLogin === selectedAccount)
    if (selectedAccountData && withdrawAmount > selectedAccountData.balance) {
      toast.error('Withdrawal amount cannot exceed account balance')
      return
    }

    if (!walletAddress || walletAddress.trim() === '') {
      toast.error('Please enter your wallet address')
      return
    }

    // Basic wallet address validation (at least 20 characters)
    if (walletAddress.length < 20) {
      toast.error('Please enter a valid wallet address')
      return
    }

    try {
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accountLogin: selectedAccount,
          type: 'withdrawal',
          amount: withdrawAmount,
          walletAddress: walletAddress.trim(),
          paymentMethod: 'crypto',
        }),
      })

      const data = await response.json()
      if (response.ok) {
        toast.success('Withdrawal request created successfully. Status: Pending. Please wait for admin approval.')
        setWithdrawAmount(0)
        setWalletAddress('')
        router.push('/dashboard/history')
      } else {
        toast.error(data.message || 'Failed to create withdrawal request')
      }
    } catch (error) {
      console.error('Error creating withdrawal:', error)
      toast.error('Failed to create withdrawal request')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (accounts.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Withdraw Funds</h1>
          <p className="text-gray-600 mt-1">Withdraw funds from your trading account</p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
          <p className="text-gray-600 mb-4">You need to create a live trading account first before you can make withdrawals.</p>
          <button
            onClick={() => router.push('/dashboard/accounts')}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Create Live Account
          </button>
        </div>
      </div>
    )
  }

  const selectedAccountData = accounts.find(acc => acc.accountLogin === selectedAccount)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Withdraw Funds</h1>
        <p className="text-gray-600 mt-1">Withdraw funds from your trading account</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Withdrawal Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Withdraw Funds</h2>

          <div className="space-y-6">
            {/* Account Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Trading Account</label>
              <select
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
              >
                {accounts.map((account) => (
                  <option key={account._id} value={account.accountLogin}>
                    {account.accountLogin} - {account.currency} ({account.server})
                  </option>
                ))}
              </select>
              {selectedAccountData && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Available Balance:</span>
                    <span className="font-semibold text-gray-900">
                      {selectedAccountData.currency} {selectedAccountData.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Withdrawal Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Withdrawal Amount (USD)</label>
              <div className="relative">
                <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="number"
                  value={withdrawAmount || ''}
                  onChange={(e) => setWithdrawAmount(parseFloat(e.target.value) || 0)}
                  placeholder="Enter amount"
                  min="1"
                  step="0.01"
                  max={selectedAccountData?.balance || 0}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Wallet Address */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Wallet Address</label>
              <div className="relative">
                <FiCreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="Enter your cryptocurrency wallet address"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Enter the wallet address where you want to receive your withdrawal. Make sure the address is correct.
              </p>
            </div>

            {/* Warning */}
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> Withdrawal requests are processed within 1-3 business days. 
                Please ensure your wallet address is correct. Transactions cannot be reversed once processed.
              </p>
            </div>

            {/* Withdrawal Summary */}
            {withdrawAmount > 0 && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">Withdrawal Amount:</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${withdrawAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleWithdraw}
              disabled={!selectedAccount || !withdrawAmount || withdrawAmount <= 0}
              className="w-full bg-red-500 text-white py-4 text-lg font-semibold rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Request Withdrawal
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Balance Card */}
          {selectedAccountData && (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Account Balance</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Balance</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {selectedAccountData.currency} {selectedAccountData.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Equity</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {selectedAccountData.currency} {selectedAccountData.equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Account: {selectedAccountData.accountLogin}</p>
                  <p className="text-xs text-gray-500">Leverage: {selectedAccountData.leverage}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


