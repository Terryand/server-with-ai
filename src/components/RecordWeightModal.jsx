import { useState, useEffect } from 'react'
import './RecordWeightModal.css'

function formatDate(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
}

export default function RecordWeightModal({ date, initialWeight, onSave, onClose }) {
  const [weight, setWeight] = useState(initialWeight != null ? String(initialWeight) : '')

  useEffect(() => {
    setWeight(initialWeight != null ? String(initialWeight) : '')
  }, [date, initialWeight])

  const handleSubmit = (e) => {
    e.preventDefault()
    const w = parseFloat(weight)
    if (Number.isFinite(w) && w > 0) {
      onSave(date, w)
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3 className="modal__title">记录体重</h3>
          <button type="button" className="modal__close" onClick={onClose} aria-label="关闭">
            ×
          </button>
        </div>
        <p className="modal__date">{formatDate(date)}</p>
        <form onSubmit={handleSubmit} className="modal__form">
          <label>
            <span className="modal__label">体重 (kg)</span>
            <input
              type="number"
              step="0.1"
              min="30"
              max="200"
              placeholder="例如 68.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              autoFocus
            />
          </label>
          <div className="modal__actions">
            <button type="button" className="modal__btn modal__btn--secondary" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="modal__btn modal__btn--primary">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
