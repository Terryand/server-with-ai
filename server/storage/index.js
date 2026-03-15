/**
 * 存储层入口
 * 通过 STORAGE_TYPE 环境变量切换实现：
 * - file（默认）：本地文件 data/plan.json、data/records.json
 * - database：数据库（后续实现，可在此扩展）
 */
import { createFileStorage } from './fileStorage.js'

const STORAGE_TYPE = process.env.STORAGE_TYPE || 'file'

function createStorage() {
  switch (STORAGE_TYPE) {
    case 'file':
      return createFileStorage()
    case 'database':
      // 后续扩展：return createDatabaseStorage()
      throw new Error('Database storage not implemented yet. Set STORAGE_TYPE=file or implement createDatabaseStorage.')
    default:
      return createFileStorage()
  }
}

export const storage = createStorage()
