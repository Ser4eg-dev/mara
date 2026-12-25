import styles from './SegmentedControl.module.css'

function SegmentedControl({ value, onChange }) {
  return (
    <div className={`segmented-control ${styles['segmented-control']}`} aria-label="Деталізація">
      {['Квартал', 'Місяць', 'Рік'].map((option) => (
        <button
          key={option}
          type="button"
          className={value === option ? 'is-active' : ''}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default SegmentedControl
