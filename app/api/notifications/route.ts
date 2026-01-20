import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Notification from '@/models/Notification'
import User from '@/models/User'
import mongoose from 'mongoose'
import { getAuthenticatedUser, requireAdmin } from '@/lib/auth-utils'

// GET - Fetch notifications for current user
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get notifications where:
    // 1. Recipients array is empty (all users) OR
    // 2. User ID is in recipients array
    // Exclude notifications created by the current user (admins shouldn't see their own notifications)
    const userId = new mongoose.Types.ObjectId(user.id)
    const notifications = await Notification.find({
      $and: [
        {
          $or: [
            { recipients: { $size: 0 } }, // All users
            { recipients: { $in: [userId] } }, // Specific user
          ],
        },
        { createdBy: { $ne: userId } }, // Exclude notifications created by current user
      ],
    })
      .populate('createdBy', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .limit(50)

    // Check which notifications are read
    const notificationsWithReadStatus = notifications.map((notif: any) => ({
      _id: notif._id,
      title: notif.title,
      message: notif.message,
      type: notif.type,
      createdAt: notif.createdAt,
      createdBy: notif.createdBy,
      isRead: notif.readBy.some((id: any) => id.toString() === userId.toString()),
    }))

    // Count unread notifications
    const unreadCount = notificationsWithReadStatus.filter((n: any) => !n.isRead).length

    return NextResponse.json({
      success: true,
      notifications: notificationsWithReadStatus,
      unreadCount,
    })
  } catch (error: any) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notifications', details: error.message },
      { status: 500 }
    )
  }
}

// POST - Create new notification (admin only)
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const user = await requireAdmin()

    const { title, message, type, recipientIds } = await request.json()

    if (!title || !message) {
      return NextResponse.json(
        { error: 'Title and message are required' },
        { status: 400 }
      )
    }

    // If recipientIds is empty or not provided, send to all users
    // Otherwise, send to specific users
    const recipients = recipientIds && recipientIds.length > 0
      ? recipientIds.map((id: string) => new mongoose.Types.ObjectId(id))
      : []

    const notification = new Notification({
      title,
      message,
      type: type || 'info',
      recipients,
      readBy: [],
      createdBy: new mongoose.Types.ObjectId(user.id),
    })

    await notification.save()

    return NextResponse.json({
      success: true,
      notification,
    })
  } catch (error: any) {
    console.error('Error creating notification:', error)
    return NextResponse.json(
      { error: 'Failed to create notification', details: error.message },
      { status: 500 }
    )
  }
}

