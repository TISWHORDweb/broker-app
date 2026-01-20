const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fxtraders'

async function verifySuperAdmin() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    const User = mongoose.model('User', new mongoose.Schema({}, { strict: false }))

    // Check if superadmin exists
    let admin = await User.findOne({ email: 'fxtraders@gmail.com' })

    if (admin) {
      console.log('📋 Superadmin found:')
      console.log('   Email:', admin.email)
      console.log('   Role:', admin.role)
      console.log('   Account Type:', admin.accountType)

      // Update role if missing
      if (!admin.role || admin.role !== 'superadmin') {
        admin.role = 'superadmin'
        await admin.save()
        console.log('✅ Updated role to superadmin')
      } else {
        console.log('✅ Role is already set to superadmin')
      }
    } else {
      console.log('❌ Superadmin not found. Creating...')
      const hashedPassword = await bcrypt.hash('fxtraders123', 10)
      admin = await User.create({
        firstName: 'FX',
        lastName: 'Traders',
        email: 'fxtraders@gmail.com',
        phone: '+1234567890',
        password: hashedPassword,
        role: 'superadmin',
        accountType: 'VIP',
        isActive: true,
      })
      console.log('✅ Superadmin created successfully')
      console.log('   Email:', admin.email)
      console.log('   Role:', admin.role)
    }

    await mongoose.disconnect()
    console.log('✅ Disconnected from MongoDB')
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

verifySuperAdmin()



