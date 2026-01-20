'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FiUsers, FiDollarSign, FiCreditCard, FiEdit, FiTrash2, FiX, FiCheck, FiFilter } from 'react-icons/fi'

interface User {
  _id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  accountType: string
  isActive?: boolean
  createdAt: string
}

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
}

interface Wallet {
  _id: string
  name: string
  address: string
  type: string
  currency: string
  isActive: boolean
}

export default function AdminDashboard() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialTab = searchParams.get('tab') || 'traders'
  
  const [users, setUsers] = useState<User[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [wallets, setWallets] = useState<Wallet[]>([])
  const [activeTab, setActiveTab] = useState<'traders' | 'transactions' | 'wallets'>(initialTab as any || 'traders')
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [showEditUserModal, setShowEditUserModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [walletForm, setWalletForm] = useState({ name: '', address: '', type: 'crypto', currency: 'USD' })
  const [userForm, setUserForm] = useState({ firstName: '', lastName: '', email: '', phone: '', accountType: 'Basic', isActive: true })
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [transactionStatus, setTransactionStatus] = useState('')
  const [adminNotes, setAdminNotes] = useState('')
  const [transactionFilter, setTransactionFilter] = useState({ status: 'all', type: 'all' })

  useEffect(() => {
    // Verify admin access first
    verifyAdminAccess()
  }, [])

  useEffect(() => {
    if (activeTab === 'traders') fetchUsers()
    if (activeTab === 'transactions') fetchTransactions()
    if (activeTab === 'wallets') fetchWallets()
  }, [activeTab])

  const verifyAdminAccess = async () => {
    try {
      const response = await fetch('/api/auth/me', { cache: 'no-store' })
      const data = await response.json()
      
      if (response.ok && data.user) {
        const role = data.user.role || 'user'
        
        // Redirect non-admins
        if (role !== 'admin' && role !== 'superadmin') {
          router.push('/dashboard')
          return
        }
      } else {
        router.push('/login')
      }
    } catch (error) {
      console.error('Error verifying admin access:', error)
      router.push('/login')
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [transactionFilter])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        setUsers(data.users)
      } else {
        console.error('Error fetching users:', data.message)
        if (response.status === 401 || response.status === 403) {
          alert('Unauthorized access. Please log in as admin.')
        }
      }
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  const fetchTransactions = async () => {
    try {
      const response = await fetch('/api/transactions', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        let filtered = data.transactions
        
        if (transactionFilter.status !== 'all') {
          filtered = filtered.filter((t: Transaction) => t.status === transactionFilter.status)
        }
        if (transactionFilter.type !== 'all') {
          filtered = filtered.filter((t: Transaction) => t.type === transactionFilter.type)
        }
        
        setTransactions(filtered)
      } else {
        console.error('Error fetching transactions:', data.message)
        if (response.status === 401 || response.status === 403) {
          alert('Unauthorized access. Please log in as admin.')
        }
      }
    } catch (error) {
      console.error('Error fetching transactions:', error)
    }
  }

  const fetchWallets = async () => {
    try {
      const response = await fetch('/api/wallets', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        setWallets(data.wallets)
      } else {
        console.error('Error fetching wallets:', data.message)
        if (response.status === 401 || response.status === 403) {
          alert('Unauthorized access. Please log in as admin.')
        }
      }
    } catch (error) {
      console.error('Error fetching wallets:', error)
    }
  }

  const handleEditUser = (user: User) => {
    setSelectedUser(user)
    setUserForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      accountType: user.accountType,
      isActive: user.isActive !== false,
    })
    setShowEditUserModal(true)
  }

  const handleUpdateUser = async () => {
    if (!selectedUser) return

    try {
      const response = await fetch(`/api/admin/users/${selectedUser._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userForm),
      })

      const data = await response.json()
      if (response.ok) {
        setShowEditUserModal(false)
        setSelectedUser(null)
        fetchUsers()
        alert('User updated successfully')
      } else {
        alert(data.message || 'Failed to update user')
      }
    } catch (error) {
      console.error('Error updating user:', error)
      alert('Failed to update user')
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return
    }

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
      })

      const data = await response.json()
      if (response.ok) {
        fetchUsers()
        alert('User deleted successfully')
      } else {
        alert(data.message || 'Failed to delete user')
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Failed to delete user')
    }
  }

  const handleDeactivateUser = async (user: User) => {
    const newStatus = !user.isActive
    try {
      const response = await fetch(`/api/admin/users/${user._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isActive: !newStatus }),
      })

      const data = await response.json()
      if (response.ok) {
        fetchUsers()
        alert(`User ${newStatus ? 'activated' : 'deactivated'} successfully`)
      } else {
        alert(data.message || 'Failed to update user')
      }
    } catch (error) {
      console.error('Error updating user:', error)
      alert('Failed to update user')
    }
  }

  const handleCreateWallet = async () => {
    try {
      const response = await fetch('/api/wallets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(walletForm),
      })

      const data = await response.json()
      if (response.ok) {
        setShowWalletModal(false)
        setWalletForm({ name: '', address: '', type: 'crypto', currency: 'USD' })
        fetchWallets()
        alert('Wallet created successfully')
      } else {
        alert(data.message || 'Failed to create wallet')
      }
    } catch (error) {
      console.error('Error creating wallet:', error)
      alert('Failed to create wallet')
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">Manage traders, transactions, and wallets</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('traders')}
          className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'traders' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          <FiUsers className="inline mr-2" size={16} />
          Manage Traders ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('transactions')}
          className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'transactions' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          <FiDollarSign className="inline mr-2" size={16} />
          Transactions ({transactions.length})
        </button>
        <button
          onClick={() => setActiveTab('wallets')}
          className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'wallets' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          <FiCreditCard className="inline mr-2" size={16} />
          Add Wallet ({wallets.length})
        </button>
      </div>

      {/* Manage Traders Tab */}
      {activeTab === 'traders' && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Account Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Joined</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.filter(u => u.role !== 'superadmin').map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{user.firstName} {user.lastName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{user.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{user.phone}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{user.accountType}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.isActive !== false ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.isActive !== false ? 'Active' : 'Deactivated'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Edit"
                        >
                          <FiEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeactivateUser(user)}
                          className={user.isActive !== false ? 'text-yellow-600 hover:text-yellow-800' : 'text-green-600 hover:text-green-800'}
                          title={user.isActive !== false ? 'Deactivate' : 'Activate'}
                        >
                          {user.isActive !== false ? <FiX size={16} /> : <FiCheck size={16} />}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4">
            <div className="flex items-center space-x-4">
              <FiFilter size={20} className="text-gray-600" />
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Status</label>
                  <select
                    value={transactionFilter.status}
                    onChange={(e) => setTransactionFilter({ ...transactionFilter, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Type</label>
                  <select
                    value={transactionFilter.type}
                    onChange={(e) => setTransactionFilter({ ...transactionFilter, type: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                  >
                    <option value="all">All Types</option>
                    <option value="deposit">Deposit</option>
                    <option value="withdrawal">Withdrawal</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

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
                  {transactions.map((transaction) => (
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
                          onClick={() => {
                            setSelectedTransaction(transaction)
                            setTransactionStatus(transaction.status)
                            setAdminNotes('')
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FiEdit size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Wallets Tab */}
      {activeTab === 'wallets' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => setShowWalletModal(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors"
            >
              + Add Wallet
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Address</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Currency</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {wallets.map((wallet) => (
                    <tr key={wallet._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{wallet.name}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-700 break-all">{wallet.address}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 capitalize">{wallet.type}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{wallet.currency}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          wallet.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {wallet.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditUserModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Edit User</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  value={userForm.firstName}
                  onChange={(e) => setUserForm({ ...userForm, firstName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  value={userForm.lastName}
                  onChange={(e) => setUserForm({ ...userForm, lastName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="text"
                  value={userForm.phone}
                  onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Account Type</label>
                <select
                  value={userForm.accountType}
                  onChange={(e) => setUserForm({ ...userForm, accountType: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                >
                  <option value="Basic">Basic</option>
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
                  <option value="VIP">VIP</option>
                </select>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={userForm.isActive}
                  onChange={(e) => setUserForm({ ...userForm, isActive: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">Active Account</label>
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => {
                    setShowEditUserModal(false)
                    setSelectedUser(null)
                  }}
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateUser}
                  className="flex-1 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Update User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wallet Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Add Wallet</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Wallet Name</label>
                <input
                  type="text"
                  value={walletForm.name}
                  onChange={(e) => setWalletForm({ ...walletForm, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Bitcoin Wallet"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Wallet Address</label>
                <input
                  type="text"
                  value={walletForm.address}
                  onChange={(e) => setWalletForm({ ...walletForm, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter wallet address"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Type</label>
                <select
                  value={walletForm.type}
                  onChange={(e) => setWalletForm({ ...walletForm, type: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                >
                  <option value="crypto">Crypto</option>
                  <option value="bank">Bank</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Currency</label>
                <select
                  value={walletForm.currency}
                  onChange={(e) => setWalletForm({ ...walletForm, currency: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => {
                    setShowWalletModal(false)
                    setWalletForm({ name: '', address: '', type: 'crypto', currency: 'USD' })
                  }}
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateWallet}
                  className="flex-1 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Create Wallet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Update Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Update Transaction</h3>
            <div className="space-y-4">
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
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Add notes about this transaction"
                />
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => {
                    setSelectedTransaction(null)
                    setTransactionStatus('')
                    setAdminNotes('')
                  }}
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
