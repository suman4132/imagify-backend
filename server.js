import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'

const app = express()

app.use(express.json())

// Allow CORS from any origin
app.use(cors({ origin: '*' }))

// ✅ Prevent multiple DB connections in serverless
let isConnected = false
async function connectOnce() {
  if (!isConnected) {
    await connectDB()
    isConnected = true
  }
}

await connectOnce()

app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)

app.get('/', (req, res) => {
  res.send('API Working fine 🚀')
})

// ❌ DO NOT use app.listen() in Vercel
// app.listen(PORT, () => console.log('Server running on port ' + PORT))

// ✅ Export app for Vercel
export default app
