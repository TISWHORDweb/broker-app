'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface UserOnlyRouteProps {
  children: React.ReactNode
}

export default function UserOnlyRoute({ children }: UserOnlyRouteProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    checkAuthorization()
  }, [])

  const checkAuthorization = async () => {
    try {
      const response = await fetch('/api/auth/me', { cache: 'no-store' })
      const data = await response.json()
      
      if (response.ok && data.user) {
        const role = data.user.role || 'user'
        
        // Redirect admin/superadmin to admin dashboard
        if (role === 'admin' || role === 'superadmin') {
          router.push('/dashboard/admin-dashboard')
          return
        }
        
        setAuthorized(true)
      } else {
        router.push('/login')
      }
    } catch (error) {
      console.error('Error checking authorization:', error)
      router.push('/login')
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

  if (!authorized) {
    return null
  }

  return <>{children}</>
}



