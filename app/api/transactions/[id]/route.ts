import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-utils'
import connectDB from '@/lib/mongodb'
import Transaction from '@/models/Transaction'
import Account from '@/models/Account'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const admin = await requireAdmin()

    const { status, adminNotes } = await request.json()

    if (!status || !['pending', 'approved', 'rejected', 'completed'].includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 })
    }

    const transaction = await Transaction.findById(params.id)
    if (!transaction) {
      return NextResponse.json({ message: 'Transaction not found' }, { status: 404 })
    }

    // If status is being changed to approved/completed and it's a deposit, update account balance
    if ((status === 'approved' || status === 'completed') && transaction.type === 'deposit' && transaction.status === 'pending') {
      const account = await Account.findOne({ accountLogin: transaction.accountLogin })
      if (account) {
        account.balance += transaction.amount
        account.equity += transaction.amount
        await account.save()
      }
    }

    // If status is being changed to rejected from approved/completed and it's a deposit, reverse the balance
    if (status === 'rejected' && transaction.type === 'deposit' && (transaction.status === 'approved' || transaction.status === 'completed')) {
      const account = await Account.findOne({ accountLogin: transaction.accountLogin })
      if (account) {
        account.balance -= transaction.amount
        account.equity -= transaction.amount
        await account.save()
      }
    }

    // If status is being changed to approved/completed and it's a withdrawal, deduct from account balance
    if ((status === 'approved' || status === 'completed') && transaction.type === 'withdrawal' && transaction.status === 'pending') {
      const account = await Account.findOne({ accountLogin: transaction.accountLogin })
      if (account) {
        if (account.balance < transaction.amount) {
          return NextResponse.json({ message: 'Insufficient balance for withdrawal' }, { status: 400 })
        }
        account.balance -= transaction.amount
        account.equity -= transaction.amount
        await account.save()
      }
    }

    // If status is being changed to rejected from approved/completed and it's a withdrawal, reverse the balance deduction
    if (status === 'rejected' && transaction.type === 'withdrawal' && (transaction.status === 'approved' || transaction.status === 'completed')) {
      const account = await Account.findOne({ accountLogin: transaction.accountLogin })
      if (account) {
        account.balance += transaction.amount
        account.equity += transaction.amount
        await account.save()
      }
    }
    
    transaction.status = status
    if (adminNotes) {
      transaction.adminNotes = adminNotes
    }
    transaction.processedBy = admin.id as any
    transaction.processedAt = new Date()
    await transaction.save()

    return NextResponse.json({ message: 'Transaction updated successfully', transaction }, { status: 200 })
  } catch (error: any) {
    console.error('Error updating transaction:', error)
    if (error.message === 'Not authenticated') {
      return NextResponse.json({ message: 'Not authenticated' }, { status: 401 })
    }
    if (error.message.includes('Unauthorized')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

