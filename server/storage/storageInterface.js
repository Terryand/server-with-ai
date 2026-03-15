/**
 * 存储层抽象接口
 * 实现此接口即可切换不同存储方式（本地文件、数据库等）
 *
 * @typedef {Object} Plan
 * @property {number} startWeight - 起始体重(kg)
 * @property {number} weeks - 周期(周)
 * @property {number} goalKg - 减重目标(kg)
 * @property {string} startDate - ISO 日期字符串
 *
 * @typedef {Object.<string, number>} DailyRecords - 日期键 -> 体重(kg)，如 { "2025-03-15": 68.5 }
 */

/**
 * @interface Storage
 * @description 存储接口，所有实现需提供以下方法
 */
export const storageInterface = {
  /**
   * 获取减重计划
   * @returns {Promise<Plan|null>}
   */
  async getPlan() {},

  /**
   * 保存减重计划
   * @param {Plan} plan
   * @returns {Promise<void>}
   */
  async savePlan(plan) {},

  /**
   * 获取所有每日体重记录
   * @returns {Promise<DailyRecords>}
   */
  async getDailyRecords() {},

  /**
   * 保存单日体重记录
   * @param {string} dateKey - 日期键，格式 YYYY-MM-DD
   * @param {number} weight - 体重(kg)
   * @returns {Promise<void>}
   */
  async saveDailyRecord(dateKey, weight) {},
}
