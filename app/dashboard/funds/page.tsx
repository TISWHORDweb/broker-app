'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FiArrowUp, FiCopy, FiDollarSign, FiCreditCard } from 'react-icons/fi'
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

export default function FundsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const accountParam = searchParams.get('account')
  const typeParam = searchParams.get('type') || 'deposit'

  const [accounts, setAccounts] = useState<Account[]>([])
  const [selectedAccount, setSelectedAccount] = useState<string>(accountParam || '')
  const [depositAmount, setDepositAmount] = useState(0)
  const [wallet, setWallet] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAccounts()
    fetchWallet()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await fetch('/api/accounts', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        // Only show live accounts for deposits
        const liveAccounts = data.accounts.filter((acc: Account) => acc.accountType === 'live')
        setAccounts(liveAccounts)
        // If account param exists and is valid, set it
        if (accountParam && liveAccounts.some((acc: Account) => acc.accountLogin === accountParam)) {
          setSelectedAccount(accountParam)
        } else if (liveAccounts.length > 0 && !selectedAccount) {
          setSelectedAccount(liveAccounts[0].accountLogin)
        }
      }
    } catch (error) {
      console.error('Error fetching accounts:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchWallet = async () => {
    try {
      const response = await fetch('/api/wallets/active', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok && data.wallet) {
        setWallet(data.wallet)
      }
    } catch (error) {
      console.error('Error fetching wallet:', error)
    }
  }

  const handleConfirmPayment = async () => {
    if (!selectedAccount || !depositAmount || depositAmount <= 0) {
      toast.error('Please select an account and enter a valid deposit amount')
      return
    }

    if (!wallet) {
      toast.error('No active wallet found. Please contact support.')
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
          type: 'deposit',
          amount: depositAmount,
          walletAddress: wallet.address,
          paymentMethod: wallet.type,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        toast.success('Transaction created successfully. Status: Pending. Please wait for admin confirmation.')
        router.push('/dashboard/history')
      } else {
        toast.error(data.message || 'Failed to create transaction')
      }
    } catch (error) {
      console.error('Error creating transaction:', error)
      toast.error('Failed to create transaction')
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
          <h1 className="text-3xl font-bold text-gray-900">Deposit Funds</h1>
          <p className="text-gray-600 mt-1">Deposit funds to your trading account</p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
          <p className="text-gray-600 mb-4">You need to create a live trading account first before you can make deposits.</p>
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
        <h1 className="text-3xl font-bold text-gray-900">Deposit Funds</h1>
        <p className="text-gray-600 mt-1">Deposit funds to your trading account</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Deposit Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Deposit Funds</h2>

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
                    <span className="text-gray-600">Current Balance:</span>
                    <span className="font-semibold text-gray-900">
                      {selectedAccountData.currency} {selectedAccountData.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Deposit Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Deposit Amount (USD)</label>
              <div className="relative">
                <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="number"
                  value={depositAmount || ''}
                  onChange={(e) => setDepositAmount(parseFloat(e.target.value) || 0)}
                  placeholder="Enter amount"
                  min="1"
                  step="0.01"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Quick Amounts */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Quick Amounts</label>
              <div className="grid grid-cols-4 gap-2">
                {[100, 500, 1000, 5000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setDepositAmount(amt)}
                    className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg font-semibold transition-colors"
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Wallet Information */}
            {wallet && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-3">Payment Wallet</p>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Wallet Name:</p>
                    <p className="text-sm font-semibold text-gray-900">{wallet.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Wallet Address:</p>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-mono text-gray-900 break-all flex-1">{wallet.address}</p>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(wallet.address)
                          toast.success('Wallet address copied to clipboard!')
                        }}
                        className="px-3 py-2 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center space-x-1"
                      >
                        <FiCopy size={14} />
                        <span>Copy</span>
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Type:</p>
                    <p className="text-sm font-semibold text-gray-900 capitalize">{wallet.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Currency:</p>
                    <p className="text-sm font-semibold text-gray-900">{wallet.currency}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Warning */}
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> After making payment to the wallet address above, click "Confirm Payment" below. 
                Your transaction will be pending until admin confirms your payment.
              </p>
            </div>

            {/* Deposit Summary */}
            {depositAmount > 0 && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">Deposit Amount:</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${depositAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleConfirmPayment}
              disabled={!selectedAccount || !depositAmount || depositAmount <= 0 || !wallet}
              className="w-full bg-green-500 text-white py-4 text-lg font-semibold rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Payment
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

          {/* Deposit Instructions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Deposit Instructions</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start space-x-2">
                <span className="font-semibold text-blue-500">1.</span>
                <p>Copy the wallet address shown above</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-semibold text-blue-500">2.</span>
                <p>Send your payment to the wallet address</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-semibold text-blue-500">3.</span>
                <p>Click "Confirm Payment" after sending</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="font-semibold text-blue-500">4.</span>
                <p>Wait for admin confirmation (usually within 24 hours)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
