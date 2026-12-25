import styles from './PartnershipCard.module.css'

function PartnershipCard({ title, description, index }) {
  return (
    <article className={`partnership-card ${styles['partnership-card']}`}>
      <span className="index">0{index + 1} / ПАРТНЕРСТВО</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default PartnershipCard
