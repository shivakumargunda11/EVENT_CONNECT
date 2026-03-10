import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eventconnect'

console.log('Testing MongoDB Connection...')
console.log('Connection String:', MONGODB_URI.replace(/\/\/[^:]+:[^@]+@/, '//***:***@'))

async function testConnection() {
  try {
    console.log('\n1. Attempting to connect...')
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB successfully!')
    
    console.log('\n2. Testing database operations...')
    const db = mongoose.connection.db
    const collections = await db.listCollections().toArray()
    console.log('✅ Collections found:', collections.map(c => c.name))
    
    console.log('\n3. Connection details:')
    console.log('   - Database:', mongoose.connection.name)
    console.log('   - Host:', mongoose.connection.host)
    console.log('   - Port:', mongoose.connection.port)
    console.log('   - Ready State:', mongoose.connection.readyState)
    
    await mongoose.disconnect()
    console.log('\n✅ Test completed successfully!')
    process.exit(0)
  } catch (error) {
    console.error('\n❌ Connection failed!')
    console.error('Error:', error.message)
    console.error('\nPossible issues:')
    console.error('1. Check MongoDB Atlas Network Access (must allow your IP or 0.0.0.0/0)')
    console.error('2. Verify username and password are correct')
    console.error('3. Check if cluster is running')
    console.error('4. Verify connection string format')
    process.exit(1)
  }
}

testConnection()







