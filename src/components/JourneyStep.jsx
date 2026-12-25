import styles from './JourneyStep.module.css'

function JourneyStep({ number, title, description }) {
  return (
    <article className={`journey-step ${styles['journey-step']}`}>
      <span className={`journey-step__number ${styles['journey-step__number']}`}>{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default JourneyStep
