import styles from './JoinPage.module.css'
import PageHero from '../components/PageHero.jsx'
import { ButtonLink } from '../components/Button.jsx'
import { Link } from 'react-router-dom'
import DemoCandidateForm from '../components/DemoCandidateForm.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import FaqList from '../components/FaqList.jsx'
import JourneyStep from '../components/JourneyStep.jsx'
import PhotoPanel from '../components/PhotoPanel.jsx'
import RoleCard from '../components/RoleCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { journey, roles, trainingSteps } from '../data/content.js'
import trainingImage from '../assets/design/training.jpg'
import volunteers from '../assets/design/volunteers.jpg'

function JoinPage() {
  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ДОЛУЧИТИСЯ ДО КОМАНДИ</div>
        <h1>Твій досвід<br /><span className="title-accent">потрібен тут.</span></h1>
        <p>Військовий чи цивільний, із досвідом або на початку шляху — почни з розмови. Разом визначимо, де твої навички матимуть найбільше значення.</p>
        <div className="page-hero__actions">
          <ButtonLink to="#candidate-form">Заповнити анкету <span aria-hidden="true">↗</span></ButtonLink>
        </div>
      </PageHero>

      <section className={`section section-dark recruiting-cover ${styles['recruiting-cover']}`}>
        <div className="container">
          <PhotoPanel src={volunteers} alt="Ілюстративне фото розмови команди надворі" label="ЗНАЙОМСТВО З КОМАНДОЮ / ІЛЮСТРАТИВНЕ ФОТО" className={`recruiting-cover__photo ${styles['recruiting-cover__photo']}`} />
          <DemoNotice>Ролі та умови нижче — приклади для макета, не підтверджені вакансії. Доступність напрямів і вимоги потребують уточнення в реального рекрутера.</DemoNotice>
        </div>
      </section>

      <section className="section container">
        <div className={`recruiting-intro ${styles['recruiting-intro']}`}>
          <div>
            <SectionHeading number="01" eyebrow="ЗНАЙДИ СВІЙ НАПРЯМ" title="Команді потрібні різні навички." />
            <div className="roles-grid roles-grid--page">
              {roles.map((role) => <RoleCard key={role.mark} {...role} />)}
            </div>
          </div>
          <div className={`recruiting-criteria ${styles['recruiting-criteria']}`}>
            <div className={`recruiting-criteria__count ${styles['recruiting-criteria__count']}`}><span className="index">06 / ПРИКЛАДІВ РОЛЕЙ</span></div>
            <h3 className="subheading">Що важливо на старті</h3>
            <div className="principle-list">
              <article><h4>Готовність навчатися</h4><p>Не все потрібно вміти одразу. Важливі послідовність, увага до зворотного зв’язку та мотивація.</p></article>
              <article><h4>Командна відповідальність</h4><p>Уміння домовлятися, дотримуватися правил і поважати роботу інших.</p></article>
              <article><h4>Усвідомлений вибір</h4><p>Питання про умови, здоров’я та оформлення обговорюються індивідуально. Макет не гарантує зарахування.</p></article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading number="02" eyebrow="НАВЧАННЯ" title="Підготовка — частина шляху." description="Програма залежить від ролі й попереднього досвіду. Нижче — загальна редакційна модель знайомства з напрямом, без тактичних або технічних інструкцій." />
          <div className="training-grid">
            {trainingSteps.map(({ title, description }, index) => (
              <article className="training-card" key={title}>
                <span className="index">＋ ПІДГОТОВКА / 0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading number="05" eyebrow="ШЛЯХ КАНДИДАТА" title="Від заявки — до своєї команди." />
        <div className="journey-grid journey-grid--four">
          {journey.map((step) => <JourneyStep key={step.number} {...step} />)}
        </div>
      </section>

      <section className="section section-dark">
        <div className={`container recruiting-form-layout ${styles['recruiting-form-layout']}`}>
          <div className={`recruiting-form-layout__copy ${styles['recruiting-form-layout__copy']}`}>
            <SectionHeading number="03" eyebrow="АНКЕТА КАНДИДАТА" title={<>Перший крок —<br />розповісти про себе.</>} description="Нам важливий твій досвід, а не ідеальне резюме. Обери напрям або зазнач, що ще визначаєшся." />
            <DemoNotice label="АНКЕТА КАНДИДАТА / МАКЕТ">Цей демонстраційний макет не надсилає та не зберігає інформацію.</DemoNotice>
            <div className={`recruiting-side-note ${styles['recruiting-side-note']}`}>
              <span className="eyebrow">БЕЗПЕКА ІНФОРМАЦІЇ</span>
              <p>Не вказуй місця служби, розташування, відомості про завдання або дані інших людей. Для знайомства достатньо загального опису навичок.</p>
              <span className="index">* ОБОВ’ЯЗКОВІ ПОЛЯ МАЙБУТНЬОЇ ФОРМИ</span>
            </div>
          </div>
          <div className={`recruiting-form-layout__form ${styles['recruiting-form-layout__form']}`} id="candidate-form">
            <PhotoPanel src={trainingImage} alt="Ілюстративний кадр підготовки" label="ПІДГОТОВКА / ІЛЮСТРАТИВНИЙ КАДР" className={`recruiting-form__photo ${styles['recruiting-form__photo']}`} />
            <DemoCandidateForm />
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="faq-section">
          <div>
            <SectionHeading number="04" eyebrow="ЗАПИТАННЯ ТА ВІДПОВІДІ" title="Важливе перед стартом." description="Зрозумілі відповіді — перший крок до усвідомленого рішення." />
            <Link className="text-link" to="#candidate-form">Повернутися до анкети ↗</Link>
          </div>
          <FaqList />
        </div>
      </section>
    </>
  )
}

export default JoinPage
