import styles from './ModuleChart.module.css'

function ModuleChart({ modules, label, showHours = false }) {
  return (
    <div className={`module-chart ${styles['module-chart']}`} role="img" aria-label={label}>
      {modules.map(({ title, percent, hours }, index) => {
        const barVariant = `module-chart__bar--${index + 1}`
        return (
          <div className={`module-chart__row ${styles['module-chart__row']}`} key={title}>
            <span>{title}</span>
            <div className={`module-chart__track ${styles['module-chart__track']}`}>
              <span className={`module-chart__bar ${styles['module-chart__bar']} ${barVariant}${index > 0 && index < 4 ? ` ${styles[barVariant]}` : ''}`} style={{ width: `${percent * 2.5}%` }} />
            </div>
            <strong>{percent}%</strong>
            {showHours && <span className={`module-chart__hours ${styles['module-chart__hours']}`}>{hours} год / із 180 год</span>}
          </div>
        )
      })}
    </div>
  )
}

export default ModuleChart
