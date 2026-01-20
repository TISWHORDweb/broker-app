import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { requireUser } from '@/lib/auth-utils'
import Order from '@/models/Order'
import Account from '@/models/Account'

// PATCH - Close an order (position)
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const user = await requireUser()

    const body = await request.json()
    const { closePrice, closeReason } = body

    const order = await Order.findById(params.id)

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Verify order belongs to user
    if (order.userId.toString() !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    if (order.status === 'CLOSED') {
      return NextResponse.json(
        { error: 'Order already closed' },
        { status: 400 }
      )
    }

    // Get account for leverage calculation
    const account = await Account.findOne({
      userId: user.id,
      accountLogin: order.accountLogin,
    })

    if (!account) {
      return NextResponse.json({ error: 'Account not found' }, { status: 404 })
    }

    // Calculate profit/loss
    const contractSize = 100000
    let profit = 0
    const priceDiff = closePrice - order.openPrice

    if (order.type === 'BUY') {
      profit = priceDiff * order.volume * contractSize
    } else {
      profit = -priceDiff * order.volume * contractSize
    }

    // Add commission and swap (can be calculated)
    profit = profit - order.commission - order.swap

    // Update order
    order.status = 'CLOSED'
    order.closePrice = closePrice
    order.currentPrice = closePrice
    order.profit = profit
    order.closeTime = new Date()
    if (closeReason) {
      order.comment = closeReason // Store close reason in comment field
    }
    await order.save()

    // Update account balance
    account.balance = (account.balance || 0) + profit
    await account.save()

    return NextResponse.json(
      { success: true, order },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error closing order:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to close order' },
      { status: 500 }
    )
  }
}

// DELETE - Cancel/Delete an order (only if not executed)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const user = await requireUser()

    const order = await Order.findById(params.id)

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    if (order.userId.toString() !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Can only delete open orders
    if (order.status === 'CLOSED') {
      return NextResponse.json(
        { error: 'Cannot delete closed order' },
        { status: 400 }
      )
    }

    await Order.findByIdAndDelete(params.id)

    return NextResponse.json(
      { success: true, message: 'Order deleted successfully' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error deleting order:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }
    return NextResponse.json(
      { error: error.message || 'Failed to delete order' },
      { status: 500 }
    )
  }
}


