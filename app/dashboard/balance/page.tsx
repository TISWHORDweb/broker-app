'use client'

import { useState } from 'react'
import { FiDollarSign, FiTrendingUp, FiTrendingDown, FiEye, FiEyeOff } from 'react-icons/fi'

export default function BalancePage() {
  const [showBalance, setShowBalance] = useState(true)

  const balanceInfo = {
    balance: 10000.00,
    equity: 10250.50,
    margin: 500.00,
    freeMargin: 9750.50,
    marginLevel: 2050.10
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Account Balance</h1>
          <p className="text-gray-600 mt-1">View your account balance and margin information</p>
        </div>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {showBalance ? <FiEyeOff size={20} /> : <FiEye size={20} />}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiDollarSign size={24} />
            <span className="text-blue-100 text-sm">Balance</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${balanceInfo.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiTrendingUp size={24} />
            <span className="text-green-100 text-sm">Equity</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${balanceInfo.equity.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiDollarSign size={24} />
            <span className="text-purple-100 text-sm">Margin Used</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${balanceInfo.margin.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <FiTrendingDown size={24} />
            <span className="text-orange-100 text-sm">Free Margin</span>
          </div>
          <p className="text-3xl font-bold">
            {showBalance ? `$${balanceInfo.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Detailed Balance Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Account Balance</p>
              <p className="text-2xl font-bold text-gray-900">
                {showBalance ? `$${balanceInfo.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
              </p>
              <p className="text-sm text-gray-500 mt-1">Your current account balance</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Equity</p>
              <p className="text-2xl font-bold text-gray-900">
                {showBalance ? `$${balanceInfo.equity.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
              </p>
              <p className="text-sm text-gray-500 mt-1">Balance + Floating P/L</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Margin Level</p>
              <p className="text-2xl font-bold text-green-600">
                {showBalance ? `${balanceInfo.marginLevel.toFixed(2)}%` : '••••'}
              </p>
              <p className="text-sm text-gray-500 mt-1">Equity / Margin × 100</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Free Margin</p>
              <p className="text-2xl font-bold text-gray-900">
                {showBalance ? `$${balanceInfo.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
              </p>
              <p className="text-sm text-gray-500 mt-1">Equity - Margin Used</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

