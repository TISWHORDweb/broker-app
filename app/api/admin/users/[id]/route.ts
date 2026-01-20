import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Account from '@/models/Account'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const currentUser = await requireAdmin()

    const { firstName, lastName, email, phone, accountType, isActive } = await request.json()

    const targetUser = await User.findById(params.id)
    if (!targetUser) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 })
    }

    // Don't allow editing superadmin account details (regular users can't have superadmin role, but check anyway)
    if ((targetUser as any).role === 'superadmin' && currentUser.role !== 'superadmin') {
      return NextResponse.json({ message: 'Cannot edit superadmin account' }, { status: 403 })
    }

    if (firstName) targetUser.firstName = firstName
    if (lastName) targetUser.lastName = lastName
    if (email) targetUser.email = email
    if (phone) targetUser.phone = phone
    if (accountType) targetUser.accountType = accountType
    if (typeof isActive === 'boolean') {
      targetUser.set('isActive', isActive)
    }

    await targetUser.save()

    return NextResponse.json({ message: 'User updated successfully', user: targetUser }, { status: 200 })
  } catch (error: any) {
    console.error('Error updating user:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    await requireAdmin()

    // Don't allow deleting superadmin
    const targetUser = await User.findById(params.id)
    if (!targetUser) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 })
    }

    if ((targetUser as any).role === 'superadmin') {
      return NextResponse.json({ message: 'Cannot delete super admin' }, { status: 403 })
    }

    // Delete user's accounts
    await Account.deleteMany({ userId: params.id })

    // Delete user
    await User.findByIdAndDelete(params.id)

    return NextResponse.json({ message: 'User deleted successfully' }, { status: 200 })
  } catch (error: any) {
    console.error('Error deleting user:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

