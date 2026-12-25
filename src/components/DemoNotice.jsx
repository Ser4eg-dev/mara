import styles from './DemoNotice.module.css'

function DemoNotice({ children, className = '', label = 'ДЕМО / НЕ ОФІЦІЙНИЙ ЗВІТ' }) {
  return (
    <p className={`demo-notice ${styles['demo-notice']} ${className}`}>
      <span className={`demo-notice__mark ${styles['demo-notice__mark']}`} aria-hidden="true">!</span>
      <span className={`demo-notice__copy ${styles['demo-notice__copy']}`}>
        <span className={`demo-notice__label ${styles['demo-notice__label']}`}>[ {label} ]</span>
        <span>{children}</span>
      </span>
    </p>
  )
}

export default DemoNotice
