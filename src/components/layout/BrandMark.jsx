import styles from './SiteHeader.module.css'
function BrandMark() {
  return (
    <span className={`brand-mark ${styles['brand-mark']}`} aria-hidden="true">
      <img src="/mara-logo.png" alt="" />
    </span>
  )
}

export default BrandMark
