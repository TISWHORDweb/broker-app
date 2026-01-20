import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { requireAdmin } from '@/lib/auth-utils'

// GET - Fetch all users (admin only)
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    await requireAdmin()

    const users = await User.find({})
      .select('firstName lastName email _id')
      .sort({ createdAt: -1 })

    return NextResponse.json({
      success: true,
      users,
    })
  } catch (error: any) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users', details: error.message },
      { status: 500 }
    )
  }
}

