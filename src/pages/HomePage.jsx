import styles from './HomePage.module.css'
import { ButtonLink } from '../components/Button.jsx'
import { Link } from 'react-router-dom'
import AnalyticsCharts from '../components/AnalyticsCharts.jsx'
import DemoCandidateForm from '../components/DemoCandidateForm.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import FaqList from '../components/FaqList.jsx'
import JourneyStep from '../components/JourneyStep.jsx'
import PartnershipCard from '../components/PartnershipCard.jsx'
import PhotoPanel from '../components/PhotoPanel.jsx'
import RoleCard from '../components/RoleCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Slider from '../components/Slider.jsx'
import StatCard from '../components/StatCard.jsx'
import StoryCard from '../components/StoryCard.jsx'
import {
  analyticsModules,
  blogItems,
  directions,
  journey,
  newsItems,
  partnerships,
  principles,
  roles,
} from '../data/content.js'
import engineeringTeam from '../assets/design/engineering-team.jpg'
import engineer from '../assets/design/engineer.jpg'
import volunteers from '../assets/design/volunteers.jpg'

function HomePage() {
  const featuredStory = blogItems.find((item) => item.slug === 'civilna-majsternia')
  const editorialPicks = ['operator-uvaha', 'simuliator-ta-navchannia', 'dovira-tehnologiia']
    .map((slug) => blogItems.find((item) => item.slug === slug))

  return (
    <>
      <Slider />
      <div className="principle-strip">
        <span className="eyebrow">НАШ ПІДХІД</span>
        {principles.map(({ number, title }) => <span className="principle-strip__item" key={number}>{title}</span>)}
      </div>

      <section className={`section container home-about-section ${styles['home-about-section']}`} id="about">
        <SectionHeading
          number="01"
          eyebrow="ПРО ПІДРОЗДІЛ"
          title={<>Нова культура служби.<br className={`home-about-title-break ${styles['home-about-title-break']}`} />{' '}Спільна відповідальність.</>}
          description="HUMAN FIRST. TECHNOLOGY FORWARD."
          className={`home-about-heading ${styles['home-about-heading']}`}
        />
        <div className={`home-about-grid ${styles['home-about-grid']}`}>
          <PhotoPanel src={engineeringTeam} alt="Ілюстративне фото команди MARA" label="КОМАНДА / ІЛЮСТРАТИВНЕ ЗОБРАЖЕННЯ" className="mission-photo" />
          <div className={`home-about-copy ${styles['home-about-copy']}`}>
            <p className="mission-lead">MARA — батальйон безпілотних систем. Розвідувальні дрони, важкі бомбери та FPV поєднують людей і технології заради захисту України та збереження життя. Основа команди — підготовка, довіра й фаховість.</p>
            <div className={`home-directions ${styles['home-directions']}`}>
              {directions.map(({ number, title, description }) => (
                <Link className={`home-direction ${styles['home-direction']}`} to="/about" key={number}>
                  <span className="index">{number}</span>
                  <span className={`home-direction__copy ${styles['home-direction__copy']}`}><strong>{title}</strong><span>{description}</span></span>
                  <span className={`home-direction__arrow ${styles['home-direction__arrow']}`} aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="news">
        <div className="container">
          <SectionHeading
            number="02"
            eyebrow="НОВИНИ"
            title="У фокусі — головне"
            action={<Link className="text-link" to="/news">Усі новини <span aria-hidden="true">↗</span></Link>}
          />
          <div className="stories-grid stories-grid--three">
            {newsItems.slice(0, 3).map((item) => <StoryCard key={item.slug} story={item} />)}
          </div>
          <DemoNotice>Демонстраційні редакційні матеріали. Події та дати наведено як приклад.</DemoNotice>
        </div>
      </section>

      <section className="section container" id="analytics">
        <SectionHeading number="03" eyebrow="ВІДКРИТА АНАЛІТИКА" title="Системність у цифрах" />
        <DemoNotice>Умовна модель підготовки. Це не звіт про реальний підрозділ або бойові результати.</DemoNotice>
        <div className="stats-grid">
          <StatCard value="180" unit="ГОД" description="Умовна програма підготовки" />
          <StatCard value="06" unit="РОЛЕЙ" description="Напрями для кандидатів" />
          <StatCard value="04" unit="МОДУЛІ" description="У структурі навчання" />
          <StatCard value="01" unit="КОМАНДА" description="Спільний вектор розвитку" />
        </div>
        <div className={`home-analytics ${styles['home-analytics']}`}>
          <AnalyticsCharts compact />
          <div className={`home-analytics__copy ${styles['home-analytics__copy']}`}>
            <span className="eyebrow">НАВЧАЛЬНА МОДЕЛЬ / 100%</span>
            <h3>Підготовка — це система.</h3>
            <p>Ілюстративний розподіл часу між чотирма модулями. Реальна програма залежить від ролі та досвіду кандидата.</p>
            <Link className="text-link" to="/analytics">Детальніше про модель <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="module-chips">
          {analyticsModules.map(({ title, percent }) => <span key={title}><b>{percent}%</b>{title}</span>)}
        </div>
      </section>

      <section className="section section-dark" id="recruiting">
        <div className="container">
          <SectionHeading
            number="04"
            eyebrow="ДОЛУЧИТИСЯ ДО КОМАНДИ"
            title="Твій досвід потрібен тут."
            description="Військовий чи цивільний, із досвідом або на початку шляху — почни з розмови. Разом визначимо, де твої навички матимуть найбільше значення."
          />
          <div className="recruitment-preview">
            <div className="roles-grid">
              {roles.map((role) => <RoleCard key={role.mark} {...role} />)}
              <p className="reassurance">ПРОЗОРИЙ ВІДБІР. ПІДГОТОВКА ДО РОЛІ. ПІДТРИМКА КОМАНДИ.</p>
            </div>
            <DemoCandidateForm compact />
          </div>
          <DemoNotice>Ролі в макеті — приклади, а не підтверджені вакансії. Доступність напрямів і вимоги потрібно уточнювати через офіційні канали.</DemoNotice>
          <Link className="text-link" to="/join">Детальніше про рекрутинг <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="section container">
        <SectionHeading number="05" eyebrow="ШЛЯХ КАНДИДАТА" title="Від заявки — до своєї команди." />
        <div className="journey-grid">
          {journey.map((step) => <JourneyStep key={step.number} {...step} />)}
        </div>
      </section>

      <section className="section section-dark" id="blog">
        <div className="container">
          <SectionHeading
            number="06"
            eyebrow="ЖУРНАЛ MARA"
            title="За технологіями — люди"
            description="Журнал MARA про людей, культуру, інженерію та підготовку."
            action={<Link className="text-link" to="/blog">Читати блог <span aria-hidden="true">↗</span></Link>}
          />
          <div className="blog-feature">
            <PhotoPanel src={featuredStory.image} alt={featuredStory.imageAlt} label="ЛЮДИ / ДЕМО-ІСТОРІЯ / 8 ХВ" className="blog-feature__photo" />
            <div>
              <span className="eyebrow">ВИБІР РЕДАКЦІЇ / ЛЮДИ</span>
              <h3>{featuredStory.title}</h3>
              <p>{featuredStory.summary}</p>
              <ButtonLink variant="secondary" to={`/blog/${featuredStory.slug}`}>Читати історію <span aria-hidden="true">↗</span></ButtonLink>
            </div>
          </div>
          <div className="stories-grid stories-grid--three blog-preview-grid">
            {editorialPicks.map((item) => <StoryCard key={item.slug} story={item} />)}
          </div>
          <DemoNotice>Редакційний концепт. Усі історії та зображення ілюстративні.</DemoNotice>
        </div>
      </section>

      <section className="section container" id="partnership">
        <SectionHeading number="07" eyebrow="ПАРТНЕРСТВО" title="Сильніші у взаємодії." description="Спільна справа потребує різних компетенцій. Відкриті до змістовного діалогу та відповідальної співпраці." />
        <div className="partnership-grid">
          {partnerships.map((partnership, index) => (
            <PartnershipCard key={partnership.title} {...partnership} index={index} />
          ))}
        </div>
        <div className="partnership-cta">
          <PhotoPanel src={volunteers} alt="Ілюстративне фото розмови колег" className="partnership-photo" />
          <div><p>Маєш пропозицію або хочеш обговорити співпрацю?</p><Link className="text-link" to="/partnership">Обговорити партнерство <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="section section-dark" id="faq">
        <div className="container faq-section">
          <div>
            <SectionHeading number="08" eyebrow="ЗАПИТАННЯ ТА ВІДПОВІДІ" title="Важливе перед стартом." description="Зрозумілі відповіді — перший крок до усвідомленого рішення." />
            <Link className="text-link" to="/join">Повернутися до рекрутингу <span aria-hidden="true">↗</span></Link>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="section container contact-preview" id="contact">
        <div className="contact-preview__copy">
          <span className="eyebrow">09 / НАСТУПНИЙ КРОК</span>
          <h2>Обери свій напрям.</h2>
          <p>Майбутнє потребує твоїх навичок. Дізнайся про ролі та спосіб звернення через підтверджені офіційні канали.</p>
          <ButtonLink to="/join">Долучитися до команди <span aria-hidden="true">↗</span></ButtonLink>
        </div>
        <PhotoPanel src={engineer} alt="Ілюстративне фото фахівчині у майстерні" label="ЛЮДИ / ІЛЮСТРАТИВНЕ ЗОБРАЖЕННЯ" className="contact-preview__photo" />
      </section>
    </>
  )
}

export default HomePage
