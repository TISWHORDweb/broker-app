'use client'

import { useState } from 'react'
import { FiArrowDown, FiArrowUp, FiCreditCard, FiDollarSign } from 'react-icons/fi'

export default function FundsPage() {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw'>('deposit')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('bank')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Deposit & Withdraw</h1>
        <p className="text-gray-600 mt-1">Manage your account funds</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => setActiveTab('deposit')}
          className={`p-4 rounded-xl font-semibold transition-all ${
            activeTab === 'deposit'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <FiArrowDown className="inline mr-2" size={20} />
          Deposit
        </button>
        <button
          onClick={() => setActiveTab('withdraw')}
          className={`p-4 rounded-xl font-semibold transition-all ${
            activeTab === 'withdraw'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <FiArrowUp className="inline mr-2" size={20} />
          Withdraw
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            {activeTab === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds'}
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
              <div className="relative">
                <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="bank">Bank Transfer</option>
                <option value="card">Credit/Debit Card</option>
                <option value="crypto">Cryptocurrency</option>
                <option value="paypal">PayPal</option>
                <option value="skrill">Skrill</option>
              </select>
            </div>

            {method === 'card' && (
              <div className="space-y-4 p-4 bg-gray-50 rounded-xl">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">
                {activeTab === 'deposit' ? 'Deposit' : 'Withdrawal'} Amount:
              </p>
              <p className="text-2xl font-bold text-gray-900">
                ${amount || '0.00'}
              </p>
            </div>

            <button className="w-full btn-primary py-4 text-lg font-semibold">
              {activeTab === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds'}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Account Balance</h3>
            <p className="text-4xl font-bold text-gray-900 mb-2">$10,000.00</p>
            <p className="text-sm text-gray-600">Available for trading</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Amounts</h3>
            <div className="grid grid-cols-2 gap-2">
              {[100, 500, 1000, 5000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt.toString())}
                  className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg font-semibold transition-colors"
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Methods</h3>
            <div className="space-y-2">
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <FiCreditCard className="mr-3 text-blue-500" size={20} />
                <span className="font-semibold">Credit Card</span>
              </div>
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <FiDollarSign className="mr-3 text-green-500" size={20} />
                <span className="font-semibold">Bank Transfer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

