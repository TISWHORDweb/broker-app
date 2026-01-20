'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  FiHome,
  FiTrendingUp,
  FiBarChart2,
  FiDollarSign,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiCreditCard,
  FiFileText,
  FiHelpCircle,
  FiBell,
  FiSearch,
  FiChevronRight,
  FiUsers,
  FiArrowUp,
  FiArrowDown
} from 'react-icons/fi'
import RiskWarning from './RiskWarning'
import NotificationBell from './NotificationBell'
import ToastContainer from './Toast'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  accountType: string
  role?: string
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      // Add cache-busting to ensure we get fresh data
      const response = await fetch('/api/auth/me', {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
        }
      })
      const data = await response.json()
      if (response.ok && data.user) {
        // Role is now properly handled by API (checks Admin collection)
        const userData = {
          ...data.user,
          role: data.user?.role || 'user'
        }
        
        setUser(userData)
      } else {
        console.error('❌ Auth failed:', data.error || 'Unknown error')
        router.push('/login')
      }
    } catch (error) {
      console.error('❌ Error fetching user:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/login')
    } catch (error) {
      router.push('/login')
    }
  }

  // Different menu items for superadmin
  // Check role from user object - ensure superadmin email always has superadmin role
  let userRole = user?.role || 'user'
  
  // Force superadmin role for superadmin email
  if (user?.email === 'fxtraders@gmail.com') {
    userRole = 'superadmin'
  }
  
  const isSuperAdmin = userRole === 'superadmin' || userRole === 'admin'
  
  const menuItems = isSuperAdmin ? [
    { icon: FiHome, label: 'Dashboard', path: '/dashboard/admin-dashboard' },
    { icon: FiUsers, label: 'Manage Traders', path: '/dashboard/admin/traders' },
    { icon: FiDollarSign, label: 'Transactions', path: '/dashboard/admin/transactions' },
    { icon: FiCreditCard, label: 'Add Wallet', path: '/dashboard/admin/wallets' },
    { icon: FiBell, label: 'Notifications', path: '/dashboard/admin/notifications' },
    { icon: FiArrowUp, label: 'Deposit', path: '/dashboard/funds' },
  ] : [
    { icon: FiHome, label: 'Dashboard', path: '/dashboard' },
    { icon: FiTrendingUp, label: 'Trading', path: '/dashboard/trading' },
    { icon: FiBarChart2, label: 'Market Analysis', path: '/dashboard/market-analysis' },
    { icon: FiDollarSign, label: 'Trading Account', path: '/dashboard/accounts' },
    { icon: FiCreditCard, label: 'Account Balance', path: '/dashboard/balance' },
    { icon: FiArrowUp, label: 'Deposit', path: '/dashboard/funds' },
    { icon: FiArrowDown, label: 'Withdraw', path: '/dashboard/withdraw' },
    { icon: FiFileText, label: 'Transaction History', path: '/dashboard/history' },
    { icon: FiTrendingUp, label: 'Trading History', path: '/dashboard/trading-history' },
    { icon: FiUser, label: 'Profile Settings', path: '/dashboard/profile' },
    { icon: FiHelpCircle, label: 'Support', path: '/dashboard/support' },
  ]

  // Hide sidebar on trading page
  const hideSidebar = pathname === '/dashboard/trading'

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Sidebar */}
      {!hideSidebar && (
      <aside className={`fixed top-0 left-0 z-40 h-screen transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 w-64 bg-gradient-to-b from-gray-900 to-gray-800 border-r border-gray-700`}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-700">
            <div className="relative w-32 h-16 mx-auto">
              <Image
                src="/assets/logo/white:blue-logo.png"
                alt="FXTraders Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-xs truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-gray-400 text-xs truncate">{user?.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 bg-blue-500/20 text-blue-300 text-xs rounded">
                  {user?.role === 'superadmin' ? 'Super Admin' : user?.accountType}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1 sidebar-scroll">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.path
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={18} />
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && <FiChevronRight className="ml-auto" size={14} />}
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-700">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200 w-full"
            >
              <FiLogOut size={18} />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      </aside>
      )}

      {/* Main Content */}
      <div className={hideSidebar ? '' : 'lg:pl-64'}>
        {!hideSidebar && (
          <>
            {/* Top Bar */}
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
              <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                  <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                  >
                    {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                  </button>

                  <div className="flex-1 max-w-2xl mx-4">
                    <div className="relative">
                      <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <NotificationBell />
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Page Content */}
            <main className="p-4 sm:p-6 lg:p-8">
              {children}
            </main>

            {/* Risk Warning */}
            <RiskWarning />
          </>
        )}
        {hideSidebar && (
          <>
            {children}
            <RiskWarning />
          </>
        )}
      </div>
      
      {/* Toast Notifications */}
      <ToastContainer />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && !hideSidebar && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

