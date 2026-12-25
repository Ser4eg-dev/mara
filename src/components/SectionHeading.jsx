import styles from './SectionHeading.module.css'

function SectionHeading({ number, eyebrow, title, description, action, className = '' }) {
  return (
    <div className={`section-heading ${styles['section-heading']} ${className}`}>
      <div>
        {(number || eyebrow) && (
          <div className="eyebrow">
            {number && <span className={`section-heading__number ${styles['section-heading__number']}`}>{number} / </span>}
            {eyebrow}
          </div>
        )}
        <h2>{title}</h2>
      </div>
      {(description || action) && (
        <div className={`section-heading__aside ${styles['section-heading__aside']}`}>
          {description && <p>{description}</p>}
          {action}
        </div>
      )}
    </div>
  )
}

export default SectionHeading
