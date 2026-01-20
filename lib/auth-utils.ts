import { cookies } from 'next/headers'
import { verifyToken } from './auth'
import connectDB from './mongodb'
import User from '@/models/User'
import Admin from '@/models/Admin'

export interface AuthUser {
  id: string
  email: string
  role: string
  firstName?: string
  lastName?: string
  isAdmin?: boolean
}

/**
 * Get authenticated user from token
 * Checks both Admin and User collections
 */
export async function getAuthenticatedUser(): Promise<AuthUser | null> {
  try {
    await connectDB()
    const token = cookies().get('token')?.value

    if (!token) {
      return null
    }

    const decoded = verifyToken(token) as { id: string }
    if (!decoded || !decoded.id) {
      return null
    }

    // First check Admin collection (for superadmin/admin)
    let admin = await Admin.findById(decoded.id).select('-password').lean()
    
    if (admin) {
      return {
        id: (admin as any)._id.toString(),
        email: (admin as any).email,
        role: (admin as any).role || 'admin',
        firstName: (admin as any).firstName,
        lastName: (admin as any).lastName,
        isAdmin: true,
      }
    }

    // If not admin, check User collection
    const user = await User.findById(decoded.id).select('-password').lean()
    
    if (!user) {
      return null
    }

    // Regular users always have role 'user'
    return {
      id: (user as any)._id.toString(),
      email: (user as any).email,
      role: 'user',
      firstName: (user as any).firstName,
      lastName: (user as any).lastName,
      isAdmin: false,
    }
  } catch (error) {
    console.error('Error getting authenticated user:', error)
    return null
  }
}

/**
 * Check if user is admin or superadmin
 */
export async function requireAdmin(): Promise<AuthUser> {
  const user = await getAuthenticatedUser()
  
  if (!user) {
    throw new Error('Not authenticated')
  }

  if (user.role !== 'admin' && user.role !== 'superadmin') {
    throw new Error('Unauthorized - Admin access required')
  }

  return user
}

/**
 * Check if user is superadmin
 */
export async function requireSuperAdmin(): Promise<AuthUser> {
  const user = await getAuthenticatedUser()
  
  if (!user) {
    throw new Error('Not authenticated')
  }

  if (user.role !== 'superadmin') {
    throw new Error('Unauthorized - Superadmin access required')
  }

  return user
}

/**
 * Check if user is regular user (not admin)
 */
export async function requireUser(): Promise<AuthUser> {
  const user = await getAuthenticatedUser()
  
  if (!user) {
    throw new Error('Not authenticated')
  }

  if (user.role === 'admin' || user.role === 'superadmin') {
    throw new Error('Unauthorized - Regular user access only')
  }

  return user
}

