import styles from './SiteFooter.module.css';
import { Link } from 'react-router-dom';

const footerLinks = [
  { to: '/about', label: 'Про нас' },
  { to: '/join', label: 'Вакансії' },
  { to: '/blog', label: 'Блог' },
  { to: '/analytics', label: 'Аналітика' }
];

function SiteFooter() {
  return (
    <footer className={`site-footer ${styles['site-footer']}`} id="contacts">
      <div className={`container footer-main ${styles['footer-main']}`}>
        <div className={`footer-contact ${styles['footer-contact']}`}>
          <span className={`concept-email ${styles['concept-email']}`}>hello@mara.example</span>
          <small className={`demo-label ${styles['demo-label']}`}>ДЕМОНСТРАЦІЙНА АДРЕСА / НЕ ДЛЯ ЗВ’ЯЗКУ</small>
        </div>
        <div className={`footer-nav ${styles['footer-nav']}`}>
          <div className={`footer-column ${styles['footer-column']}`}>
            {footerLinks.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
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
        <p>
          Матеріали, зображення, вакансії та статистика демонстраційні. Форма заявки — візуальний макет, що не збирає
          персональних даних.
        </p>
        <Link to="/privacy">Політика конфіденційності</Link>
      </div>
    </footer>
  );
}

export default SiteFooter;
