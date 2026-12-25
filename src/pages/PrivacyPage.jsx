import styles from './PrivacyPage.module.css'
import PageHero from '../components/PageHero.jsx'
import { Link } from 'react-router-dom'

function PrivacyPage() {
  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ІНФОРМАЦІЯ ПРО ДАНІ</div>
        <h1 className="privacy-page__title">Конфіденційність<br /><span className="title-accent">і безпека.</span></h1>
        <p>Поточна версія сайту є демонстраційним макетом і не збирає та не надсилає персональні дані.</p>
      </PageHero>
      <section className="section section-dark">
        <div className={`container prose privacy-copy ${styles['privacy-copy']}`}>
          <h2>Форма заявки</h2>
          <p>Анкета — демонстраційний макет: браузер перевіряє заповнення полів, але дані не передаються на сервер і не зберігаються.</p>
          <h2>Контент та ілюстрації</h2>
          <p>Зображення, вакансії, дати й статистичні дані є ілюстративними. Не використовуйте їх як офіційні відомості про підрозділ.</p>
          <h2>Офіційні звернення</h2>
          <p>Для актуальної інформації користуйтеся лише підтвердженими офіційними ресурсами 66-ї окремої механізованої бригади.</p>
          <Link className="text-link" to="/">Повернутися на головну <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}

export default PrivacyPage
