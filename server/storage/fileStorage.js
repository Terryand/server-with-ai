import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, '../../data')
const PLAN_FILE = path.join(DATA_DIR, 'plan.json')
const RECORDS_FILE = path.join(DATA_DIR, 'records.json')

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true })
}

async function readJson(filePath, defaultValue) {
  try {
    const raw = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(raw)
  } catch (err) {
    if (err.code === 'ENOENT') return defaultValue
    throw err
  }
}

async function writeJson(filePath, data) {
  await ensureDataDir()
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

/**
 * 本地文件存储实现
 * 数据保存在 data/ 目录：plan.json、records.json
 */
export function createFileStorage() {
  return {
    async getPlan() {
      const p = await readJson(PLAN_FILE, null)
      if (!p || typeof p.startWeight !== 'number' || typeof p.weeks !== 'number' || typeof p.goalKg !== 'number' || !p.startDate) {
        return null
      }
      return p
    },

    async savePlan(plan) {
      if (!plan) return
      const toSave = {
        startWeight: plan.startWeight,
        weeks: plan.weeks,
        goalKg: plan.goalKg,
        startDate: plan.startDate,
      }
      if (plan.startDate instanceof Date) {
        toSave.startDate = plan.startDate.toISOString()
      }
      await writeJson(PLAN_FILE, toSave)
    },

    async getDailyRecords() {
      const obj = await readJson(RECORDS_FILE, {})
      return typeof obj === 'object' && obj !== null ? obj : {}
    },

    async saveDailyRecord(dateKey, weight) {
      const records = await this.getDailyRecords()
      records[dateKey] = weight
      await writeJson(RECORDS_FILE, records)
    },
  }
}
