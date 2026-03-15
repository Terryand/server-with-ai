import { useState, useMemo, useEffect } from 'react'
import PlanForm from './components/PlanForm'
import CalendarMonth from './components/CalendarMonth'
import RecordWeightModal from './components/RecordWeightModal'
import * as api from './api'
import './App.css'

/** 计算从 startDate 起每个周六的日期 → 目标体重（每周六为当周目标体重） */
function computeSaturdayTargets(plan) {
  if (!plan) return {}
  const { startWeight, weeks, goalKg, startDate } = plan
  const start = new Date(startDate)
  start.setHours(0, 0, 0, 0)
  const dayOfWeek = start.getDay()
  const daysUntilFirstSaturday = (6 - dayOfWeek + 7) % 7
  const firstSaturday = new Date(start)
  firstSaturday.setDate(start.getDate() + daysUntilFirstSaturday)
  const out = {}
  for (let w = 1; w <= weeks; w++) {
    const saturday = new Date(firstSaturday)
    saturday.setDate(firstSaturday.getDate() + (w - 1) * 7)
    const targetWeight = startWeight - (goalKg * w) / weeks
    const key = `${saturday.getFullYear()}-${String(saturday.getMonth() + 1).padStart(2, '0')}-${String(saturday.getDate()).padStart(2, '0')}`
    out[key] = targetWeight.toFixed(1)
  }
  return out
}

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function App() {
  const [plan, setPlanState] = useState(null)
  const [dailyRecords, setDailyRecords] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [year, setYear] = useState(() => new Date().getFullYear())
  const [month, setMonth] = useState(() => new Date().getMonth())
  const [recordModal, setRecordModal] = useState(null)

  const saturdayTargets = useMemo(() => computeSaturdayTargets(plan), [plan])

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setError(null)
        const [planData, recordsData] = await Promise.all([api.getPlan(), api.getDailyRecords()])
        if (!cancelled) {
          setPlanState(planData)
          setDailyRecords(recordsData || {})
        }
      } catch (err) {
        if (!cancelled) setError(err.message || '加载失败')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const handleSavePlan = async (form) => {
    const startDate = new Date()
    startDate.setHours(0, 0, 0, 0)
    const newPlan = {
      startWeight: form.startWeight,
      weeks: form.weeks,
      goalKg: form.goalKg,
      startDate,
    }
    try {
      await api.savePlan(newPlan)
      setPlanState(newPlan)
    } catch (err) {
      setError(err.message || '保存失败')
    }
  }

  const goPrevMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear((y) => y - 1)
    } else {
      setMonth((m) => m - 1)
    }
  }

  const goNextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear((y) => y + 1)
    } else {
      setMonth((m) => m + 1)
    }
  }

  const handleRecordWeight = async (date, weight) => {
    const key = dateKey(date)
    try {
      await api.saveDailyRecord(key, weight)
      setDailyRecords((prev) => ({ ...prev, [key]: weight }))
    } catch (err) {
      setError(err.message || '保存失败')
    }
  }

  const handleDayClick = (date) => {
    if (!plan) return
    const key = dateKey(date)
    setRecordModal({ date, initialWeight: dailyRecords[key] })
  }

  if (loading) {
    return (
      <div className="app">
        <div className="app__loading">加载中…</div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">减重计划</h1>
        <p className="app__subtitle">
          设置周期与目标，在月历中查看每周六的目标体重。保存计划后，点击任意日期可记录当天体重。
        </p>
        {error && (
          <div className="app__error" role="alert">
            {error}
          </div>
        )}
      </header>
      <main className="app__main">
        <PlanForm onSave={handleSavePlan} />
        <CalendarMonth
          year={year}
          month={month}
          saturdayTargets={saturdayTargets}
          dailyRecords={dailyRecords}
          hasPlan={!!plan}
          onDayClick={handleDayClick}
          onPrevMonth={goPrevMonth}
          onNextMonth={goNextMonth}
        />
      </main>
      {recordModal && (
        <RecordWeightModal
          date={recordModal.date}
          initialWeight={recordModal.initialWeight}
          onSave={handleRecordWeight}
          onClose={() => setRecordModal(null)}
        />
      )}
    </div>
  )
}
