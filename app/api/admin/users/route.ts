import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'

export async function GET(request: Request) {
  try {
    await connectDB()
    const admin = await requireAdmin()

    // Get all users (regular users only, not admins)
    // Users collection should only contain regular users, but filter to be safe
    const users = await User.find().select('-password').sort({ createdAt: -1 })

    // Filter out any users with admin roles and the current admin's email
    const filteredUsers = users.filter((u: any) => {
      const email = (u as any).email?.toLowerCase()
      const role = (u as any).role
      // Exclude admin/superadmin roles and the current admin's email
      return role !== 'admin' && role !== 'superadmin' && email !== admin.email?.toLowerCase()
    })

    return NextResponse.json({ users: filteredUsers }, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching users:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

