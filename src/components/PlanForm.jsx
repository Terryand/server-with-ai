import { useState } from 'react'
import './PlanForm.css'

export default function PlanForm({ onSave }) {
  const [startWeight, setStartWeight] = useState('')
  const [weeks, setWeeks] = useState('')
  const [goalKg, setGoalKg] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const sw = parseFloat(startWeight)
    const w = parseInt(weeks, 10)
    const g = parseFloat(goalKg)
    if (Number.isFinite(sw) && Number.isInteger(w) && w > 0 && Number.isFinite(g) && g > 0) {
      onSave({ startWeight: sw, weeks: w, goalKg: g })
    }
  }

  return (
    <form className="plan-form" onSubmit={handleSubmit}>
      <h3 className="plan-form__title">减重计划</h3>
      <div className="plan-form__row">
        <label>
          <span className="plan-form__label">当前体重 (kg)</span>
          <input
            type="number"
            step="0.1"
            min="30"
            max="200"
            placeholder="例如 70"
            value={startWeight}
            onChange={(e) => setStartWeight(e.target.value)}
          />
        </label>
        <label>
          <span className="plan-form__label">减重目标 (kg)</span>
          <input
            type="number"
            step="0.1"
            min="0.1"
            placeholder="例如 4"
            value={goalKg}
            onChange={(e) => setGoalKg(e.target.value)}
          />
        </label>
        <label>
          <span className="plan-form__label">周期 (周)</span>
          <input
            type="number"
            min="1"
            max="52"
            placeholder="例如 8"
            value={weeks}
            onChange={(e) => setWeeks(e.target.value)}
          />
        </label>
      </div>
      <button type="submit" className="plan-form__submit">保存计划</button>
    </form>
  )
}
