import './CalendarMonth.css'

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

function getMonthDays(year, month) {
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const startPad = first.getDay()
  const daysInMonth = last.getDate()
  const prevMonth = new Date(year, month, 0)
  const prevDays = prevMonth.getDate()
  const cells = []
  for (let i = 0; i < startPad; i++) {
    cells.push({
      date: prevDays - startPad + i + 1,
      currentMonth: false,
      day: new Date(year, month - 1, prevDays - startPad + i + 1),
    })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      date: d,
      currentMonth: true,
      day: new Date(year, month, d),
    })
  }
  const remaining = 42 - cells.length
  for (let i = 1; i <= remaining; i++) {
    cells.push({
      date: i,
      currentMonth: false,
      day: new Date(year, month + 1, i),
    })
  }
  return cells
}

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function CalendarMonth({ year, month, saturdayTargets, dailyRecords = {}, hasPlan, onDayClick, onPrevMonth, onNextMonth }) {
  const cells = getMonthDays(year, month)
  const todayKey = dateKey(new Date())

  return (
    <div className="calendar">
      <header className="calendar__header">
        <button type="button" className="calendar__nav" onClick={onPrevMonth} aria-label="上一月">
          ‹
        </button>
        <h2 className="calendar__title">
          {year}年{month + 1}月
        </h2>
        <button type="button" className="calendar__nav" onClick={onNextMonth} aria-label="下一月">
          ›
        </button>
      </header>
      <div className="calendar__weekdays">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="calendar__weekday">
            {wd}
          </div>
        ))}
      </div>
      <div className="calendar__grid">
        {cells.map((cell, i) => {
          const key = dateKey(cell.day)
          const isSaturday = cell.day.getDay() === 6
          const target = saturdayTargets[key]
          const recorded = dailyRecords[key]
          const isToday = key === todayKey
          const isClickable = hasPlan && onDayClick
          return (
            <div
              key={i}
              role={isClickable ? 'button' : undefined}
              tabIndex={isClickable ? 0 : undefined}
              className={`calendar__cell ${!cell.currentMonth ? 'calendar__cell--other' : ''} ${isSaturday ? 'calendar__cell--saturday' : ''} ${isToday ? 'calendar__cell--today' : ''} ${isClickable ? 'calendar__cell--clickable' : ''}`}
              onClick={isClickable ? () => onDayClick(cell.day) : undefined}
              onKeyDown={isClickable ? (e) => e.key === 'Enter' && onDayClick(cell.day) : undefined}
            >
              <span className="calendar__date">{cell.date}</span>
              {recorded != null && (
                <div className="calendar__recorded">
                  <span className="calendar__recorded-label">记录</span>
                  <span className="calendar__recorded-value">{Number(recorded).toFixed(1)} kg</span>
                </div>
              )}
              {target != null && (
                <div className="calendar__target">
                  <span className="calendar__target-label">目标</span>
                  <span className="calendar__target-value">{target} kg</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
