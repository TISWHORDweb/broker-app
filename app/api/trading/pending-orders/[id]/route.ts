import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { requireUser } from '@/lib/auth-utils'
import PendingOrder from '@/models/PendingOrder'

// PATCH - Update pending order
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const user = await requireUser()

    const body = await request.json()
    const { price, stopLoss, takeProfit, expiration } = body

    const pendingOrder = await PendingOrder.findById(params.id)

    if (!pendingOrder) {
      return NextResponse.json(
        { error: 'Pending order not found' },
        { status: 404 }
      )
    }

    // Verify order belongs to user
    if (pendingOrder.userId.toString() !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    if (pendingOrder.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'Can only update pending orders' },
        { status: 400 }
      )
    }

    // Update fields
    if (price !== undefined) pendingOrder.price = price
    if (stopLoss !== undefined) pendingOrder.stopLoss = stopLoss
    if (takeProfit !== undefined) pendingOrder.takeProfit = takeProfit
    if (expiration !== undefined) pendingOrder.expiration = expiration ? new Date(expiration) : undefined

    await pendingOrder.save()

    return NextResponse.json(
      { success: true, pendingOrder },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error updating pending order:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to update pending order' },
      { status: 500 }
    )
  }
}

// DELETE - Cancel pending order
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const user = await requireUser()

    const pendingOrder = await PendingOrder.findById(params.id)

    if (!pendingOrder) {
      return NextResponse.json(
        { error: 'Pending order not found' },
        { status: 404 }
      )
    }

    if (pendingOrder.userId.toString() !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    if (pendingOrder.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'Can only cancel pending orders' },
        { status: 400 }
      )
    }

    pendingOrder.status = 'CANCELLED'
    await pendingOrder.save()

    return NextResponse.json(
      { success: true, message: 'Pending order cancelled successfully' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error cancelling pending order:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to cancel pending order' },
      { status: 500 }
    )
  }
}



