'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiCreditCard, FiPlus, FiX, FiCheck, FiEdit, FiTrash2, FiToggleLeft, FiToggleRight } from 'react-icons/fi'
import { toast } from '@/components/Toast'

interface Wallet {
  _id: string
  name: string
  address: string
  type: string
  currency: string
  isActive: boolean
}

export default function WalletsPage() {
  const router = useRouter()
  const [wallets, setWallets] = useState<Wallet[]>([])
  const [loading, setLoading] = useState(true)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState<Wallet | null>(null)
  const [walletForm, setWalletForm] = useState({ 
    name: '', 
    address: '', 
    type: 'crypto', 
    currency: 'USD' 
  })

  useEffect(() => {
    verifyAdminAccess()
  }, [])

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
        
        fetchWallets()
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

  const fetchWallets = async () => {
    try {
      const response = await fetch('/api/wallets', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok) {
        setWallets(data.wallets)
      } else {
        console.error('Error fetching wallets:', data.message)
        if (response.status === 401 || response.status === 403) {
          toast.error('Unauthorized access. Please log in as admin.')
        }
      }
    } catch (error) {
      console.error('Error fetching wallets:', error)
    }
  }

  const handleCreateWallet = async () => {
    if (!walletForm.name || !walletForm.address) {
      toast.error('Please fill in all required fields')
      return
    }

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
        toast.success('Wallet created successfully')
      } else {
        toast.error(data.message || 'Failed to create wallet')
      }
    } catch (error) {
      console.error('Error creating wallet:', error)
      toast.error('Failed to create wallet')
    }
  }

  const handleEditWallet = (wallet: Wallet) => {
    setSelectedWallet(wallet)
    setWalletForm({
      name: wallet.name,
      address: wallet.address,
      type: wallet.type,
      currency: wallet.currency,
    })
    setShowEditModal(true)
  }

  const handleUpdateWallet = async () => {
    if (!selectedWallet || !walletForm.name || !walletForm.address) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      const response = await fetch(`/api/wallets/${selectedWallet._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(walletForm),
      })

      const data = await response.json()
      if (response.ok) {
        setShowEditModal(false)
        setSelectedWallet(null)
        setWalletForm({ name: '', address: '', type: 'crypto', currency: 'USD' })
        fetchWallets()
        toast.success('Wallet updated successfully')
      } else {
        toast.error(data.message || 'Failed to update wallet')
      }
    } catch (error) {
      console.error('Error updating wallet:', error)
      toast.error('Failed to update wallet')
    }
  }

  const handleDeleteWallet = async (walletId: string) => {
    if (!window.confirm('Are you sure you want to delete this wallet? This action cannot be undone.')) return

    try {
      const response = await fetch(`/api/wallets/${walletId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchWallets()
        toast.success('Wallet deleted successfully')
      } else {
        const data = await response.json()
        toast.error(data.message || 'Failed to delete wallet')
      }
    } catch (error) {
      console.error('Error deleting wallet:', error)
      toast.error('Failed to delete wallet')
    }
  }

  const handleToggleWalletStatus = async (wallet: Wallet) => {
    try {
      const response = await fetch(`/api/wallets/${wallet._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isActive: !wallet.isActive }),
      })

      if (response.ok) {
        fetchWallets()
        toast.success(`Wallet ${!wallet.isActive ? 'activated' : 'deactivated'} successfully`)
      } else {
        const data = await response.json()
        toast.error(data.message || 'Failed to update wallet status')
      }
    } catch (error) {
      console.error('Error toggling wallet status:', error)
      toast.error('Failed to update wallet status')
    }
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Wallets</h1>
          <p className="text-sm text-gray-600 mt-1">Add and manage payment wallets for deposits</p>
        </div>
        <button
          onClick={() => setShowWalletModal(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
        >
          <FiPlus size={16} />
          <span>Add Wallet</span>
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
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {wallets.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500 text-sm">
                    No wallets found. Add your first wallet to start accepting deposits.
                  </td>
                </tr>
              ) : (
                wallets.map((wallet) => (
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
                    <td className="px-6 py-4 text-sm flex items-center space-x-2">
                      <button
                        onClick={() => handleEditWallet(wallet)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit Wallet"
                      >
                        <FiEdit size={16} />
                      </button>
                      <button
                        onClick={() => handleToggleWalletStatus(wallet)}
                        className={`${wallet.isActive ? 'text-orange-600 hover:text-orange-800' : 'text-green-600 hover:text-green-800'}`}
                        title={wallet.isActive ? 'Deactivate Wallet' : 'Activate Wallet'}
                      >
                        {wallet.isActive ? <FiToggleLeft size={18} /> : <FiToggleRight size={18} />}
                      </button>
                      <button
                        onClick={() => handleDeleteWallet(wallet._id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete Wallet"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Wallet Modal */}
      {showEditModal && selectedWallet && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Edit Wallet</h3>
              <button onClick={() => {
                setShowEditModal(false)
                setSelectedWallet(null)
                setWalletForm({ name: '', address: '', type: 'crypto', currency: 'USD' })
              }} className="text-gray-400 hover:text-gray-600">
                <FiX size={24} />
              </button>
            </div>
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
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                </select>
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => {
                    setShowEditModal(false)
                    setSelectedWallet(null)
                    setWalletForm({ name: '', address: '', type: 'crypto', currency: 'USD' })
                  }}
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateWallet}
                  className="flex-1 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Update Wallet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Wallet Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add Wallet</h3>
              <button onClick={() => setShowWalletModal(false)} className="text-gray-400 hover:text-gray-600">
                <FiX size={24} />
              </button>
            </div>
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
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                </select>
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={() => setShowWalletModal(false)}
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateWallet}
                  className="flex-1 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Add Wallet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

