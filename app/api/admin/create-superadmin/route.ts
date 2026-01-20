import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { hashPassword } from '@/lib/auth'

export async function POST(request: Request) {
  await connectDB()

  try {
    // Check if super admin already exists
    const existingAdmin = await User.findOne({ email: 'fxtraders@gmail.com' })
    if (existingAdmin) {
      return NextResponse.json({ message: 'Super admin already exists' }, { status: 400 })
    }

    const hashedPassword = await hashPassword('fxtraders123')

    const superAdmin = await User.create({
      firstName: 'FX',
      lastName: 'Traders',
      email: 'fxtraders@gmail.com',
      phone: '+1234567890',
      password: hashedPassword,
      role: 'superadmin',
      accountType: 'VIP',
      isActive: true,
    })

    return NextResponse.json({ message: 'Super admin created successfully', user: { id: superAdmin._id, email: superAdmin.email } }, { status: 201 })
  } catch (error) {
    console.error('Error creating super admin:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

