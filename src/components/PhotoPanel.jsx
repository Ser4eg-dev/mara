import styles from './PhotoPanel.module.css'

function PhotoPanel({ src, alt, label, className = '' }) {
  return (
    <figure className={`photo-panel ${styles['photo-panel']} ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      {label && <figcaption className={`photo-panel__label ${styles['photo-panel__label']}`}>{label}</figcaption>}
    </figure>
  )
}

export default PhotoPanel
