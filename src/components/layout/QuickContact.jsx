import styles from './QuickContact.module.css'
import { site } from '../../data/site.js'

function QuickContact() {
  const { isDemo, recruiterPhone, recruiterTelegram } = site

  return (
    <aside className={styles['quick-contact']} aria-label="Швидкий зв’язок із рекрутером">
      <a className={styles['quick-contact__primary']} href={recruiterTelegram} target="_blank" rel="noreferrer">
        Написати рекрутеру <span aria-hidden="true">↗</span>
        {isDemo && <small>ДЕМО</small>}
      </a>
      {recruiterPhone && (
        <a className={styles['quick-contact__call']} href={`tel:${recruiterPhone}`}>Подзвонити</a>
      )}
    </aside>
  )
}

export default QuickContact
