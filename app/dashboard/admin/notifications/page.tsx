'use client'

import { useState, useEffect } from 'react'
import { FiBell, FiSend, FiX, FiUsers, FiUser } from 'react-icons/fi'
import { toast } from '@/components/Toast'

interface User {
  _id: string
  firstName: string
  lastName: string
  email: string
}

interface Notification {
  _id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  recipients: string[]
  createdAt: string
  createdBy?: {
    firstName: string
    lastName: string
  } | null
}

export default function AdminNotificationsPage() {
  const [users, setUsers] = useState<User[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showModal, setShowModal] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [sendToAll, setSendToAll] = useState(true)
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info' as 'info' | 'success' | 'warning' | 'error',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchUsers()
    fetchNotifications()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok && data.users) {
        setUsers(data.users.filter((u: User) => u.email !== 'fxtraders@gmail.com'))
      }
    } catch (error) {
      toast.error('Failed to fetch users')
    }
  }

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/admin/notifications', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok && data.success) {
        setNotifications(data.notifications)
      }
    } catch (error) {
      toast.error('Failed to fetch notifications')
    }
  }

  const handleSendNotification = async () => {
    if (!formData.title || !formData.message) {
      toast.error('Please fill in title and message')
      return
    }

    setLoading(true)
    try {
      const recipientIds = sendToAll ? [] : selectedUsers
      const response = await fetch('/api/notifications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          message: formData.message,
          type: formData.type,
          recipientIds,
        }),
      })

      const data = await response.json()
      if (response.ok && data.success) {
        toast.success('Notification sent successfully!')
        setShowModal(false)
        setFormData({ title: '', message: '', type: 'info' })
        setSelectedUsers([])
        setSendToAll(true)
        fetchNotifications()
      } else {
        toast.error(data.error || 'Failed to send notification')
      }
    } catch (error) {
      toast.error('Failed to send notification')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteNotification = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this notification?')) return

    try {
      const response = await fetch(`/api/notifications/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('Notification deleted successfully!')
        fetchNotifications()
      } else {
        toast.error('Failed to delete notification')
      }
    } catch (error) {
      toast.error('Failed to delete notification')
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">Send notifications to users</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
        >
          <FiSend size={18} />
          <span>Send Notification</span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Recent Notifications</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {notifications.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <FiBell size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No notifications sent yet</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div key={notification._id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-bold text-gray-900">{notification.title}</h3>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold border ${getTypeColor(
                          notification.type
                        )}`}
                      >
                        {notification.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{notification.message}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        {notification.recipients.length === 0
                          ? 'All Users'
                          : `${notification.recipients.length} User(s)`}
                      </span>
                      <span>
                        {new Date(notification.createdAt).toLocaleString()}
                      </span>
                      <span>
                        By: {notification.createdBy?.firstName || 'Unknown'} {notification.createdBy?.lastName || ''}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteNotification(notification._id)}
                    className="ml-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <FiX size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Send Notification Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Send Notification</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter notification title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter notification message"
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as any })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="info">Info</option>
                  <option value="success">Success</option>
                  <option value="warning">Warning</option>
                  <option value="error">Error</option>
                </select>
              </div>

              {/* Recipients */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Send To
                </label>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      checked={sendToAll}
                      onChange={() => {
                        setSendToAll(true)
                        setSelectedUsers([])
                      }}
                      className="w-4 h-4 text-blue-500"
                    />
                    <FiUsers size={20} className="text-gray-600" />
                    <span className="font-semibold">All Users</span>
                  </label>

                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      checked={!sendToAll}
                      onChange={() => setSendToAll(false)}
                      className="w-4 h-4 text-blue-500"
                    />
                    <FiUser size={20} className="text-gray-600" />
                    <span className="font-semibold">Selected Users</span>
                  </label>

                  {!sendToAll && (
                    <div className="mt-3 max-h-60 overflow-y-auto border border-gray-300 rounded-lg p-3">
                      {users.map((user) => (
                        <label
                          key={user._id}
                          className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user._id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedUsers([...selectedUsers, user._id])
                              } else {
                                setSelectedUsers(selectedUsers.filter((id) => id !== user._id))
                              }
                            }}
                            className="w-4 h-4 text-blue-500"
                          />
                          <span className="text-sm">
                            {user.firstName} {user.lastName} ({user.email})
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendNotification}
                  disabled={loading || !formData.title || !formData.message}
                  className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FiSend size={18} />
                      <span>Send Notification</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

