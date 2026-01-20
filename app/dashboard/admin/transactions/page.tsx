'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiDollarSign, FiEdit, FiFilter, FiCheck, FiX } from 'react-icons/fi'

interface Transaction {
  _id: string
  userId: {
    firstName: string
    lastName: string
    email: string
  }
  accountLogin: string
  type: string
  amount: number
  currency: string
  status: string
  walletAddress?: string
  createdAt: string
  adminNotes?: string
}

export default function TransactionsPage() {
  const router = useRouter()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [transactionStatus, setTransactionStatus] = useState('')
  const [adminNotes, setAdminNotes] = useState('')
  const [showEditModal, setShowEditModal] = useState(false)
  const [filter, setFilter] = useState({ status: 'all', type: 'all' })

  useEffect(() => {
    verifyAdminAccess()
  }, [])

  useEffect(() => {
    if (!loading) {
      fetchTransactions()
    }
  }, [filter])

  const verifyAdminAccess = async () => {
    try {
      const response = await fetch('/api/auth/me', { cache: 'no-store' })
      const data = await response.json()
      
      if (response.ok && data.user) {
        const role = data.user.role || 'user'
        
        if (role !== 'admin' && role !== 'superadmin') {
          router.push('/dashboard')
          return
        }
        
        fetchTransactions()
      } else {
        router.push('/login')
      }
    } catch (error) {
      console.error('Error verifying admin access:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const fetchTransactions = async () => {
    try {
      const response = await fetch('/api/transactions', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        let filtered = data.transactions
        
        if (filter.status !== 'all') {
          filtered = filtered.filter((t: Transaction) => t.status === filter.status)
        }
        if (filter.type !== 'all') {
          filtered = filtered.filter((t: Transaction) => t.type === filter.type)
        }
        
        setTransactions(filtered)
      } else {
        console.error('Error fetching transactions:', data.message)
      }
    } catch (error) {
      console.error('Error fetching transactions:', error)
    }
  }

  const handleUpdateTransaction = async () => {
    if (!selectedTransaction || !transactionStatus) return

    try {
      const response = await fetch(`/api/transactions/${selectedTransaction._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: transactionStatus,
          adminNotes,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setShowEditModal(false)
        setSelectedTransaction(null)
        setTransactionStatus('')
        setAdminNotes('')
        fetchTransactions()
        alert('Transaction updated successfully')
      } else {
        alert(data.message || 'Failed to update transaction')
      }
    } catch (error) {
      console.error('Error updating transaction:', error)
      alert('Failed to update transaction')
    }
  }

  const handleEditClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setTransactionStatus(transaction.status)
    setAdminNotes(transaction.adminNotes || '')
    setShowEditModal(true)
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
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <p className="text-sm text-gray-600 mt-1">Manage all platform transactions</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <FiFilter size={18} className="text-gray-600" />
          <span className="text-sm font-semibold text-gray-700">Filters:</span>
        </div>
        <select
          value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={filter.type}
          onChange={(e) => setFilter({ ...filter, type: e.target.value })}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
        >
          <option value="all">All Types</option>
          <option value="deposit">Deposit</option>
          <option value="withdrawal">Withdrawal</option>
        </select>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Account</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500 text-sm">
                    No transactions found
                  </td>
                </tr>
              ) : (
                transactions.map((transaction) => (
                  <tr key={transaction._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {transaction.userId?.firstName} {transaction.userId?.lastName}
                      <br />
                      <span className="text-xs text-gray-500">{transaction.userId?.email}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{transaction.accountLogin}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        transaction.type === 'deposit' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {transaction.currency} {transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                        transaction.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                        transaction.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{new Date(transaction.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => handleEditClick(transaction)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit Transaction"
                      >
                        <FiEdit size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Transaction Modal */}
      {showEditModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Update Transaction</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-400 hover:text-gray-600">
                <FiX size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Transaction ID</label>
                <input
                  type="text"
                  value={selectedTransaction._id}
                  disabled
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Amount</label>
                <input
                  type="text"
                  value={`${selectedTransaction.currency} ${selectedTransaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  disabled
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              {selectedTransaction.type === 'withdrawal' && selectedTransaction.walletAddress && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Wallet Address</label>
                  <input
                    type="text"
                    value={selectedTransaction.walletAddress}
                    disabled
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 font-mono text-xs break-all"
                  />
                  <p className="mt-1 text-xs text-gray-500">Copy this address to send the withdrawal</p>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={transactionStatus}
                  onChange={(e) => setTransactionStatus(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Admin Notes</label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Add notes about this transaction..."
                />
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateTransaction}
                  className="flex-1 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Update Transaction
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


