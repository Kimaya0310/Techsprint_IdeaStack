import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import caseRoutes from './routes/cases.js'
import emergencyRoutes from './routes/emergency.js'
import rightsRoutes from './routes/rights.js'
import welfareRoutes from './routes/welfare.js'
import ngoRoutes from './routes/ngo.js'
import adminRoutes from './routes/admin.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Database connection (MongoDB)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/workers-platform'

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB')
}).catch((err) => {
  console.log('MongoDB connection error (using mock data):', err.message)
  console.log('Server will continue with mock data')
})

// Routes
app.use('/api/cases', caseRoutes)
app.use('/api/emergency', emergencyRoutes)
app.use('/api/rights', rightsRoutes)
app.use('/api/welfare', welfareRoutes)
app.use('/api/ngo', ngoRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Workers Platform API is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
  console.log(`API available at http://localhost:${PORT}/api`)
})

