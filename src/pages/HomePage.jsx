import styles from './HomePage.module.css';
import { Link } from 'react-router-dom';
import AnalyticsCharts from '../components/AnalyticsCharts.jsx';
import { ButtonLink } from '../components/Button.jsx';
import FaqList from '../components/FaqList.jsx';
import JourneyStep from '../components/JourneyStep.jsx';
import JoinContactForm from '../components/JoinContactForm.jsx'
import PartnershipCard from '../components/PartnershipCard.jsx';
import PhotoPanel from '../components/PhotoPanel.jsx';
import RoleCard from '../components/RoleCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Slider from '../components/Slider.jsx';
import StatCard from '../components/StatCard.jsx';
import {
  analyticsModules,
  directions,
  journey,
  partnerships,
  principles,
  roles,
  vacancies,
  vacancyDirections,
} from '../data/content.js';
import engineeringTeam from '../assets/design/engineering-team.jpg';
import volunteers from '../assets/design/volunteers.jpg';

function HomePage() {
  return (
    <>
      <Slider />
      <div className="principle-strip">
        <span className="eyebrow">НАШ ПІДХІД</span>
        {principles.map(({ number, title }) => (
          <span className="principle-strip__item" key={number}>
            {title}
          </span>
        ))}
      </div>

      <section className={`section container home-about-section ${styles['home-about-section']}`} id="about">
        <SectionHeading
          number="01"
          eyebrow="ПРО ПІДРОЗДІЛ"
          title={
            <>
              Нова культура служби.
              <br className={`home-about-title-break ${styles['home-about-title-break']}`} /> Спільна відповідальність.
            </>
          }
          description="HUMAN FIRST. TECHNOLOGY FORWARD."
          className={`home-about-heading ${styles['home-about-heading']}`}
        />
        <div className={`home-about-grid ${styles['home-about-grid']}`}>
          <PhotoPanel
            src={engineeringTeam}
            alt="Ілюстративне фото команди MARA"
            label="КОМАНДА / ІЛЮСТРАТИВНЕ ЗОБРАЖЕННЯ"
            className="mission-photo"
          />
          <div className={`home-about-copy ${styles['home-about-copy']}`}>
            <p className="mission-lead">
              MARA — батальйон безпілотних систем. Розвідувальні дрони, важкі бомбери та FPV поєднують людей і
              технології заради захисту України та збереження життя. Основа команди — підготовка, довіра й фаховість.
            </p>
            <div className={`home-directions ${styles['home-directions']}`}>
              {directions.map(({ number, title, description }) => (
                <Link className={`home-direction ${styles['home-direction']}`} to="/about" key={number}>
                  <span className="index">{number}</span>
                  <span className={`home-direction__copy ${styles['home-direction__copy']}`}>
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </span>
                  <span className={`home-direction__arrow ${styles['home-direction__arrow']}`} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="analytics">
        <SectionHeading number="02" eyebrow="ВІДКРИТА АНАЛІТИКА" title="Системність у цифрах" />
        <div className="stats-grid">
          <StatCard value="180" unit="ГОД" description="Умовна програма підготовки" />
          <StatCard
            value={String(vacancies.length)}
            unit="ВАКАНСІЙ"
            description={`Демо-каталог: ${vacancyDirections.length} напрямів`}
          />
          <StatCard value="04" unit="МОДУЛІ" description="У структурі навчання" />
          <StatCard value="01" unit="КОМАНДА" description="Спільний вектор розвитку" />
        </div>
        <div className={`home-analytics ${styles['home-analytics']}`}>
          <AnalyticsCharts />
          <div className={`home-analytics__copy ${styles['home-analytics__copy']}`}>
            <span className="eyebrow">НАВЧАЛЬНА МОДЕЛЬ / 100%</span>
            <h3>Підготовка — це система.</h3>
            <p>
              Ілюстративний розподіл часу між чотирма модулями. Реальна програма залежить від ролі та досвіду кандидата.
            </p>
            <Link className="text-link" to="/analytics">
              Детальніше про модель <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="module-chips">
          {analyticsModules.map(({ title, percent }) => (
            <span key={title}>
              <b>{percent}%</b>
              {title}
            </span>
          ))}
        </div>
      </section>

      <section className="section section-dark" id="recruiting">
        <div className="container">
          <SectionHeading
            number="03"
            eyebrow="ДОЛУЧИТИСЯ ДО КОМАНДИ"
            title="Твій досвід потрібен тут."
            description="Військовий чи цивільний, із досвідом або на початку шляху — почни з розмови. Разом визначимо, де твої навички матимуть найбільше значення."
          />
          <div className="roles-grid">
            {roles.map(role => (
              <RoleCard key={role.mark} {...role} />
            ))}
            <p className="reassurance">ПРОЗОРИЙ ВІДБІР. ПІДГОТОВКА ДО РОЛІ. ПІДТРИМКА КОМАНДИ.</p>
          </div>

          <div className="section-actions">
            <ButtonLink to="/#apply">
              Заповнити анкету <span aria-hidden="true">↓</span>
            </ButtonLink>
            <ButtonLink variant="secondary" to="/join">
              Усі вакансії <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading number="04" eyebrow="ШЛЯХ КАНДИДАТА" title="Від заявки — до своєї команди." />
        <div className="journey-grid">
          {journey.map(step => (
            <JourneyStep key={step.number} {...step} />
          ))}
        </div>
      </section>

      <section className="section container" id="partnership">
        <SectionHeading
          number="05"
          eyebrow="ПАРТНЕРСТВО"
          title="Сильніші у взаємодії."
          description="Спільна справа потребує різних компетенцій. Відкриті до змістовного діалогу та відповідальної співпраці."
        />
        <div className="partnership-grid">
          {partnerships.map((partnership, index) => (
            <PartnershipCard key={partnership.title} {...partnership} index={index} />
          ))}
        </div>
        <div className="partnership-cta">
          <PhotoPanel src={volunteers} alt="Ілюстративне фото розмови колег" className="partnership-photo" />
          <div>
            <p>Маєш пропозицію або хочеш обговорити співпрацю?</p>
            <Link className="text-link" to="/partnership">
              Обговорити партнерство <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="faq">
        <div className="container faq-section">
          <div>
            <SectionHeading
              number="06"
              eyebrow="ЗАПИТАННЯ ТА ВІДПОВІДІ"
              title="Важливе перед стартом."
              description="Зрозумілі відповіді — перший крок до усвідомленого рішення."
            />
            <Link className="text-link" to="/join">
              Повернутися до рекрутингу <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <FaqList />
        </div>
      </section>

      <section className={`section container join-cta ${styles['join-cta']}`} id="apply">
        <div className={`join-cta__heading ${styles['join-cta__heading']}`}>
          <span className="eyebrow">07 / ПРИЄДНУЙСЯ</span>
          <h2>ПРИЄДНУЙСЯ</h2>
        </div>
        <div className={`join-cta__layout ${styles['join-cta__layout']}`}>
          <div className={`join-cta__visual ${styles['join-cta__visual']}`}>
            <img src="/mara-logo.png" alt="" />
            <span>БАТАЛЬЙОН БЕЗПІЛОТНИХ СИСТЕМ</span>
          </div>
          <JoinContactForm />
        </div>
      </section>
    </>
  );
}

export default HomePage;
