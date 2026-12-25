import styles from './RoleCard.module.css'

function RoleCard({ title, skills, mark }) {
  return (
    <article className={`role-card ${styles['role-card']}`}>
      <span className="index">{mark} / РОЛЬ</span>
      <h3>{title}</h3>
      <p>{skills}</p>
    </article>
  )
}

export default RoleCard
