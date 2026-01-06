'use client'

import { FiArrowUpRight, FiArrowDownRight, FiFilter, FiDownload } from 'react-icons/fi'

export default function HistoryPage() {
  const transactions = [
    { id: 1, type: 'Deposit', amount: 5000.00, status: 'Completed', date: '2024-01-15', method: 'Bank Transfer' },
    { id: 2, type: 'Trade', amount: -250.00, status: 'Completed', date: '2024-01-14', method: 'EUR/USD Buy' },
    { id: 3, type: 'Trade', amount: 150.00, status: 'Completed', date: '2024-01-13', method: 'GBP/USD Sell' },
    { id: 4, type: 'Withdrawal', amount: -1000.00, status: 'Pending', date: '2024-01-12', method: 'Bank Transfer' },
    { id: 5, type: 'Trade', amount: -75.50, status: 'Completed', date: '2024-01-11', method: 'XAU/USD Buy' },
    { id: 6, type: 'Deposit', amount: 2000.00, status: 'Completed', date: '2024-01-10', method: 'Credit Card' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Transaction History</h1>
          <p className="text-gray-600 mt-1">View all your account transactions</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
            <FiFilter className="mr-2" size={18} />
            Filter
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
            <FiDownload className="mr-2" size={18} />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Method/Details</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.type === 'Deposit' ? 'bg-green-100 text-green-800' :
                      transaction.type === 'Withdrawal' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {transaction.type === 'Trade' && (
                        transaction.amount > 0 ? (
                          <FiArrowUpRight className="mr-1" size={12} />
                        ) : (
                          <FiArrowDownRight className="mr-1" size={12} />
                        )
                      )}
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{transaction.method}</td>
                  <td className={`px-6 py-4 text-sm font-semibold ${
                    transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount >= 0 ? '+' : ''}${Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      transaction.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

