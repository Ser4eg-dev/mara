import styles from './SiteFooter.module.css'
import { ButtonLink } from '../Button.jsx'
import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/about', label: 'Про нас' },
  { to: '/join', label: 'Рекрутинг' },
  { to: '/news', label: 'Новини' },
  { to: '/blog', label: 'Блог' },
  { to: '/analytics', label: 'Аналітика' },
]

function SiteFooter() {
  return (
    <footer className={`site-footer ${styles['site-footer']}`} id="contacts">
      <section className={`footer-cta ${styles['footer-cta']}`}>
        <div className={`container footer-cta__inner ${styles['footer-cta__inner']}`}>
          <div>
            <div className="eyebrow">МАЙБУТНЄ ПОТРЕБУЄ ТВОЇХ НАВИЧОК</div>
            <h2>Обери свій напрям.</h2>
          </div>
          <ButtonLink to="/join">Долучитися до команди <span aria-hidden="true">↗</span></ButtonLink>
        </div>
      </section>
      <div className={`container footer-main ${styles['footer-main']}`}>
        <div className={`footer-contact ${styles['footer-contact']}`}>
          <span className={`concept-email ${styles['concept-email']}`}>hello@mara.example</span>
          <small className={`demo-label ${styles['demo-label']}`}>ДЕМОНСТРАЦІЙНА АДРЕСА / НЕ ДЛЯ ЗВ’ЯЗКУ</small>
        </div>
        <div className={`footer-nav ${styles['footer-nav']}`}>
          <div className={`footer-column ${styles['footer-column']}`}>
            {footerLinks.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
          </div>
          <div className={`footer-column ${styles['footer-column']}`}>
            <div className="eyebrow">МЕДІАКАНАЛИ / КОНЦЕПТ:</div>
            <span>TELEGRAM ↗</span>
            <span>INSTAGRAM ↗</span>
            <span>YOUTUBE ↗</span>
          </div>
        </div>
      </div>
      <div className={`container footer-bottom ${styles['footer-bottom']}`}>
        <span>© {new Date().getFullYear()} MARA / ДИЗАЙН-КОНЦЕПТ</span>
        <p>Матеріали, зображення, вакансії та статистика демонстраційні. Форма заявки — візуальний макет, що не збирає персональних даних.</p>
        <Link to="/privacy">Політика конфіденційності</Link>
      </div>
    </footer>
  )
}

export default SiteFooter
