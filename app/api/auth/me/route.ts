import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Admin from '@/models/Admin'
import { verifyToken } from '@/lib/auth'

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    await connectDB()
    
    // First check Admin collection
    let admin = await Admin.findById(payload.id).select('-password').lean()
    
    if (admin) {
      const adminRole = (admin as any).role || 'admin'
      console.log('✅ API /auth/me - Admin authenticated:', {
        userId: payload.id,
        email: (admin as any).email,
        role: adminRole
      })
      
      return NextResponse.json({
        user: {
          id: (admin as any)._id.toString(),
          email: (admin as any).email,
          firstName: (admin as any).firstName,
          lastName: (admin as any).lastName,
          role: adminRole,
          isAdmin: true,
        }
      }, {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        }
      })
    }

    // If not admin, check User collection
    const user = await User.findById(payload.id).select('-password').lean()
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    console.log('✅ API /auth/me - User authenticated:', {
      userId: payload.id,
      email: (user as any).email,
      role: 'user'
    })

    return NextResponse.json({
      user: {
        id: (user as any)._id.toString(),
        email: (user as any).email,
        firstName: (user as any).firstName,
        lastName: (user as any).lastName,
        accountType: (user as any).accountType,
        phone: (user as any).phone,
        country: (user as any).country,
        role: 'user',
        isAdmin: false,
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      }
    })
  } catch (error: any) {
    console.error('Auth check error:', error)
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    )
  }
}

