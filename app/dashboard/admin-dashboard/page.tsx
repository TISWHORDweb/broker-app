'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiUsers, FiDollarSign, FiTrendingUp, FiTrendingDown, FiClock, FiCheckCircle, FiXCircle, FiCreditCard } from 'react-icons/fi'

interface DashboardStats {
  totalUsers: number
  activeUsers: number
  totalTransactions: number
  pendingTransactions: number
  totalDeposits: number
  totalWithdrawals: number
  totalRevenue: number
  activeAccounts: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activeUsers: 0,
    totalTransactions: 0,
    pendingTransactions: 0,
    totalDeposits: 0,
    totalWithdrawals: 0,
    totalRevenue: 0,
    activeAccounts: 0,
  })
  const [loading, setLoading] = useState(true)
  const [recentTransactions, setRecentTransactions] = useState<any[]>([])
  const [recentUsers, setRecentUsers] = useState<any[]>([])

  useEffect(() => {
    // Verify user is admin before loading data
    verifyAdminAccess()
  }, [])

  const verifyAdminAccess = async () => {
    try {
      const response = await fetch('/api/auth/me', { cache: 'no-store' })
      const data = await response.json()
      
      if (response.ok && data.user) {
        const role = data.user.role || 'user'
        
        // Redirect non-admins to their dashboard
        if (role !== 'admin' && role !== 'superadmin') {
          router.push('/dashboard')
          return
        }
        
        // If admin, fetch dashboard data
        fetchDashboardData()
      } else {
        router.push('/login')
      }
    } catch (error) {
      console.error('Error verifying admin access:', error)
      router.push('/login')
    }
  }

  const fetchDashboardData = async () => {
    try {
      // Fetch users
      const usersResponse = await fetch('/api/admin/users', { cache: 'no-store' })
      const usersData = await usersResponse.json()
      
      if (!usersResponse.ok) {
        console.error('Error fetching users:', usersData.message)
        return
      }
      
      // Fetch transactions
      const transactionsResponse = await fetch('/api/transactions', { cache: 'no-store' })
      const transactionsData = await transactionsResponse.json()
      
      if (!transactionsResponse.ok) {
        console.error('Error fetching transactions:', transactionsData.message)
        return
      }
      
      // Fetch accounts (admin can see all)
      const accountsResponse = await fetch('/api/accounts', { cache: 'no-store' })
      const accountsData = await accountsResponse.json()
      
      if (!accountsResponse.ok) {
        console.error('Error fetching accounts:', accountsData.message)
        return
      }

      if (usersResponse.ok && transactionsResponse.ok && accountsResponse.ok) {
        const users = usersData.users || []
        const transactions = transactionsData.transactions || []
        const accounts = accountsData.accounts || []

        // Calculate stats
        const totalUsers = users.filter((u: any) => u.role !== 'superadmin' && u.role !== 'admin').length
        const activeUsers = users.filter((u: any) => u.isActive !== false && u.role !== 'superadmin' && u.role !== 'admin').length
        const totalTransactions = transactions.length
        const pendingTransactions = transactions.filter((t: any) => t.status === 'pending').length
        const totalDeposits = transactions
          .filter((t: any) => t.type === 'deposit' && (t.status === 'completed' || t.status === 'approved'))
          .reduce((sum: number, t: any) => sum + (t.amount || 0), 0)
        const totalWithdrawals = transactions
          .filter((t: any) => t.type === 'withdrawal' && (t.status === 'completed' || t.status === 'approved'))
          .reduce((sum: number, t: any) => sum + (t.amount || 0), 0)
        const totalRevenue = totalDeposits - totalWithdrawals
        const activeAccounts = accounts.filter((a: any) => a.status === 'active').length

        setStats({
          totalUsers,
          activeUsers,
          totalTransactions,
          pendingTransactions,
          totalDeposits,
          totalWithdrawals,
          totalRevenue,
          activeAccounts,
        })

        // Get recent transactions (last 5)
        setRecentTransactions(transactions.slice(0, 5))
        
        // Get recent users (last 5)
        setRecentUsers(users.filter((u: any) => u.role !== 'superadmin' && u.role !== 'admin').slice(0, 5))
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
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

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      change: `${stats.activeUsers} active`,
      changeType: 'positive' as const,
      icon: FiUsers,
      color: 'blue',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      title: 'Total Transactions',
      value: stats.totalTransactions,
      change: `${stats.pendingTransactions} pending`,
      changeType: stats.pendingTransactions > 0 ? 'neutral' as const : 'positive' as const,
      icon: FiDollarSign,
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Deposits',
      value: `$${stats.totalDeposits.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: 'All time',
      changeType: 'positive' as const,
      icon: FiTrendingUp,
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Withdrawals',
      value: `$${stats.totalWithdrawals.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: 'All time',
      changeType: 'neutral' as const,
      icon: FiTrendingDown,
      color: 'orange',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-600',
    },
    {
      title: 'Net Revenue',
      value: `$${stats.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: stats.totalRevenue >= 0 ? 'Positive' : 'Negative',
      changeType: stats.totalRevenue >= 0 ? 'positive' as const : 'negative' as const,
      icon: FiCreditCard,
      color: 'purple',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
    {
      title: 'Active Accounts',
      value: stats.activeAccounts,
      change: 'Trading accounts',
      changeType: 'positive' as const,
      icon: FiCheckCircle,
      color: 'indigo',
      bgColor: 'bg-indigo-100',
      textColor: 'text-indigo-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">Overview of platform metrics and activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${card.bgColor}`}>
                  <Icon className={card.textColor} size={24} />
                </div>
                <span className={`text-xs font-semibold ${
                  card.changeType === 'positive' ? 'text-green-600' :
                  card.changeType === 'negative' ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  {card.change}
                </span>
              </div>
              <h3 className="text-sm text-gray-600 mb-2">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
            <a href="/dashboard/admin?tab=transactions" className="text-sm text-blue-500 hover:text-blue-600">
              View All
            </a>
          </div>
          <div className="space-y-4">
            {recentTransactions.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No transactions yet</p>
            ) : (
              recentTransactions.map((transaction) => (
                <div
                  key={transaction._id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transaction.type === 'deposit' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'deposit' ? (
                        <FiTrendingUp className={transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'} size={20} />
                      ) : (
                        <FiTrendingDown className="text-red-600" size={20} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {transaction.userId?.firstName} {transaction.userId?.lastName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {transaction.type} • {transaction.accountLogin}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                      transaction.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                      transaction.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
            <a href="/dashboard/admin?tab=traders" className="text-sm text-blue-500 hover:text-blue-600">
              View All
            </a>
          </div>
          <div className="space-y-4">
            {recentUsers.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No users yet</p>
            ) : (
              recentUsers.map((user) => (
                <div
                  key={user._id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      user.isActive !== false ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.isActive !== false ? 'Active' : 'Inactive'}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/dashboard/admin?tab=traders"
            className="p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors flex items-center space-x-3"
          >
            <FiUsers className="text-blue-600" size={24} />
            <div>
              <p className="font-semibold text-gray-900">Manage Traders</p>
              <p className="text-sm text-gray-600">View and manage all users</p>
            </div>
          </a>
          <a
            href="/dashboard/admin?tab=transactions"
            className="p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors flex items-center space-x-3"
          >
            <FiDollarSign className="text-green-600" size={24} />
            <div>
              <p className="font-semibold text-gray-900">Review Transactions</p>
              <p className="text-sm text-gray-600">{stats.pendingTransactions} pending</p>
            </div>
          </a>
          <a
            href="/dashboard/admin?tab=wallets"
            className="p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors flex items-center space-x-3"
          >
            <FiCreditCard className="text-purple-600" size={24} />
            <div>
              <p className="font-semibold text-gray-900">Manage Wallets</p>
              <p className="text-sm text-gray-600">Add and manage payment wallets</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

