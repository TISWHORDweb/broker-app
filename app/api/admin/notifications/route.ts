import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Notification from '@/models/Notification'
import { requireAdmin } from '@/lib/auth-utils'

// GET - Fetch all notifications (admin only)
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    await requireAdmin()

    const notifications = await Notification.find({})
      .populate('createdBy', 'firstName lastName email')
      .populate('recipients', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .limit(100)

    return NextResponse.json({
      success: true,
      notifications,
    })
  } catch (error: any) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notifications', details: error.message },
      { status: 500 }
    )
  }
}

