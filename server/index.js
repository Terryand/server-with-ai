import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { storage } from './storage/index.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001
const isProd = process.env.NODE_ENV === 'production'

app.use(express.json())

app.get('/api/plan', async (req, res) => {
  try {
    const plan = await storage.getPlan()
    res.json(plan)
  } catch (err) {
    console.error('GET /api/plan', err)
    res.status(500).json({ error: 'Failed to load plan' })
  }
})

app.post('/api/plan', async (req, res) => {
  try {
    const { startWeight, weeks, goalKg, startDate } = req.body
    if (typeof startWeight !== 'number' || typeof weeks !== 'number' || typeof goalKg !== 'number' || !startDate) {
      return res.status(400).json({ error: 'Invalid plan data' })
    }
    const plan = { startWeight, weeks, goalKg, startDate }
    await storage.savePlan(plan)
    res.json(plan)
  } catch (err) {
    console.error('POST /api/plan', err)
    res.status(500).json({ error: 'Failed to save plan' })
  }
})

app.get('/api/records', async (req, res) => {
  try {
    const records = await storage.getDailyRecords()
    res.json(records)
  } catch (err) {
    console.error('GET /api/records', err)
    res.status(500).json({ error: 'Failed to load records' })
  }
})

app.put('/api/records/:dateKey', async (req, res) => {
  try {
    const { dateKey } = req.params
    const { weight } = req.body
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
      return res.status(400).json({ error: 'Invalid date format (use YYYY-MM-DD)' })
    }
    if (typeof weight !== 'number' || weight <= 0) {
      return res.status(400).json({ error: 'Invalid weight' })
    }
    await storage.saveDailyRecord(dateKey, weight)
    res.json({ dateKey, weight })
  } catch (err) {
    console.error('PUT /api/records/:dateKey', err)
    res.status(500).json({ error: 'Failed to save record' })
  }
})

if (isProd) {
  app.use(express.static(path.join(__dirname, '../dist')))
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}${isProd ? ' (production)' : ''}`)
})
