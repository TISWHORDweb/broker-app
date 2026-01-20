import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Admin from '@/models/Admin'
import { comparePassword, generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { email, password } = body

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // First check Admin collection
    let admin = await Admin.findOne({ email })
    let user = null
    let userRole = 'user'
    let userData: any = null

    if (admin) {
      // Check password
      const isPasswordValid = await comparePassword(password, admin.password)
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        )
      }

      userRole = (admin as any).role || 'admin'
      userData = {
        id: admin._id.toString(),
        email: admin.email,
        firstName: admin.firstName,
        lastName: admin.lastName,
        role: userRole,
        isAdmin: true,
      }
    } else {
      // Check User collection
      user = await User.findOne({ email })
      if (!user) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        )
      }

      // Check password
      const isPasswordValid = await comparePassword(password, user.password)
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        )
      }

      userRole = 'user'
      userData = {
        id: user._id.toString(),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        accountType: user.accountType,
        role: userRole,
        isAdmin: false,
      }
    }

    // Generate token
    const token = generateToken({
      id: userData.id,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userRole
    })

    console.log('✅ User logged in:', {
      email: userData.email,
      role: userRole,
      id: userData.id,
      isAdmin: userData.isAdmin
    })

    // Set cookie
    const response = NextResponse.json(
      { 
        success: true, 
        user: userData
      },
      { status: 200 }
    )

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    return response
  } catch (error: any) {
    console.error('Signin error:', error)
    return NextResponse.json(
      { error: error.message || 'An error occurred during signin' },
      { status: 500 }
    )
  }
}




