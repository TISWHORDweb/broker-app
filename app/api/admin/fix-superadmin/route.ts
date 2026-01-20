import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'

export async function POST(request: Request) {
  await connectDB()

  try {
    // Find and update the superadmin account
    const admin = await User.findOne({ email: 'fxtraders@gmail.com' })
    
    if (!admin) {
      return NextResponse.json({ message: 'Super admin account not found' }, { status: 404 })
    }

    // Update role to superadmin - use set() to ensure it's saved
    admin.set('role', 'superadmin')
    admin.set('isActive', true)
    await admin.save()
    
    // Verify it was saved
    const updated = await User.findById(admin._id)
    console.log('✅ Updated admin role:', {
      email: updated?.email,
      role: (updated as any)?.role,
      id: updated?._id
    })

    return NextResponse.json({ 
      message: 'Super admin role updated successfully', 
      user: { 
        id: admin._id, 
        email: admin.email, 
        role: (admin as any).role 
      } 
    }, { status: 200 })
  } catch (error) {
    console.error('Error fixing super admin:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

