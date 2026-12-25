import styles from './MonthChart.module.css'

function MonthChart({ months, label, large = false }) {
  return (
    <div className={`month-chart ${styles['month-chart']}${large ? ` month-chart--large ${styles['month-chart--large']}` : ''}`} aria-label={label}>
      <div className={`month-chart__axis ${styles['month-chart__axis']}`}><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div>
      <div className={`month-chart__bars ${styles['month-chart__bars']}`}>
        {months.map(({ title, hours }) => (
          <div className={`month-chart__item ${styles['month-chart__item']}`} key={title}>
            <span>{hours} год</span><div className={`month-chart__bar ${styles['month-chart__bar']}`} style={{ height: `${hours / 80 * 100}%` }} /><span>{title}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MonthChart
