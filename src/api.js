/**
 * 数据 API 客户端
 * 所有持久化逻辑通过此模块与后端交互，与具体存储实现解耦
 */

const API_BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    const err = new Error(res.statusText || 'Request failed')
    err.status = res.status
    err.body = await res.json().catch(() => ({}))
    throw err
  }
  return res.json()
}

/**
 * 获取减重计划
 * @returns {Promise<{ startWeight: number, weeks: number, goalKg: number, startDate: string } | null>}
 */
export async function getPlan() {
  const plan = await request('/plan')
  return plan
}

/**
 * 保存减重计划
 * @param {Object} plan
 * @param {number} plan.startWeight
 * @param {number} plan.weeks
 * @param {number} plan.goalKg
 * @param {string|Date} plan.startDate
 */
export async function savePlan(plan) {
  const toSend = {
    ...plan,
    startDate: plan.startDate instanceof Date ? plan.startDate.toISOString() : plan.startDate,
  }
  await request('/plan', {
    method: 'POST',
    body: JSON.stringify(toSend),
  })
}

/**
 * 获取所有每日体重记录
 * @returns {Promise<Object.<string, number>>}
 */
export async function getDailyRecords() {
  const records = await request('/records')
  return records || {}
}

/**
 * 保存单日体重记录
 * @param {string} dateKey - YYYY-MM-DD
 * @param {number} weight
 */
export async function saveDailyRecord(dateKey, weight) {
  await request(`/records/${dateKey}`, {
    method: 'PUT',
    body: JSON.stringify({ weight }),
  })
}
