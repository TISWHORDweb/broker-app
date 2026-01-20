import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Admin from '@/models/Admin'
import User from '@/models/User'
import { hashPassword } from '@/lib/auth'

export async function POST(request: Request) {
  await connectDB()

  try {
    // Delete existing superadmin from both collections
    await Admin.deleteMany({ email: 'fxtraders@gmail.com' })
    await User.deleteMany({ email: 'fxtraders@gmail.com' })
    console.log('✅ Deleted existing superadmin accounts')

    // Create new superadmin in Admin collection
    const hashedPassword = await hashPassword('fxtraders123')

    const superAdmin = await Admin.create({
      firstName: 'FX',
      lastName: 'Traders',
      email: 'fxtraders@gmail.com',
      phone: '+1234567890',
      password: hashedPassword,
      role: 'superadmin',
      isActive: true,
    })

    // Verify it was created correctly
    const verify = await Admin.findById(superAdmin._id).lean()
    console.log('✅ Superadmin created in Admin collection:', {
      id: (verify as any)?._id,
      email: (verify as any)?.email,
      role: (verify as any)?.role
    })

    return NextResponse.json({ 
      message: 'Super admin reset successfully', 
      user: { 
        id: superAdmin._id.toString(), 
        email: superAdmin.email,
        role: (superAdmin as any).role || 'superadmin'
      } 
    }, { status: 201 })
  } catch (error: any) {
    console.error('Error resetting super admin:', error)
    return NextResponse.json({ message: 'Internal server error', error: error.message }, { status: 500 })
  }
}
