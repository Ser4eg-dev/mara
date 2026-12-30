import styles from './AboutPage.module.css';
import PageHero from '../components/PageHero.jsx';
import { ButtonLink } from '../components/Button.jsx';
import PhotoPanel from '../components/PhotoPanel.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { principles } from '../data/content.js';
import engineeringTeam from '../assets/design/engineering-team.jpg';
import engineer from '../assets/design/engineer.jpg';

const aboutDirections = [
  {
    title: 'Розвідувальні дрони',
    subtitle: 'Уважність до інформації.',
    description:
      'Робота з безпілотними системами спостереження та даними. Фаховість, точність і відповідальне ставлення до інформації.'
  },
  {
    title: 'Важкі бомбери',
    subtitle: 'Системність у кожній ланці.',
    description:
      'Окремий напрям безпілотних платформ, що потребує злагодженої роботи операторів, інженерів і технічних фахівців.'
  },
  {
    title: 'FPV',
    subtitle: 'Технології та концентрація.',
    description:
      'Поєднання навичок оператора, технічної грамотності та постійної підготовки. Важливі дисципліна й командна взаємодія.'
  },
  {
    title: 'Технічна підтримка',
    subtitle: 'Надійність починається з деталей.',
    description:
      'Електроніка, обслуговування, облік і цифрові інструменти. Робота, що підтримує безперервність командних процесів.'
  }
];

function AboutPage() {
  return (
    <>
      <PageHero>
        <div className="eyebrow">ЛЮДИ / ТЕХНОЛОГІЇ</div>
        <h1>
          Люди. Технології.
          <br />
          Спільна справа.
        </h1>
        <p>
          MARA — батальйон безпілотних систем. Розвідувальні дрони, важкі бомбери, FPV та технічна підтримка — різні
          напрями, одна відповідальність.
        </p>
      </PageHero>

      <section className={`container about-cover ${styles['about-cover']}`}>
        <PhotoPanel
          src={engineeringTeam}
          alt="Ілюстративне зображення команди у майстерні"
          label="КОМАНДА / ІЛЮСТРАТИВНЕ ЗОБРАЖЕННЯ"
        />
      </section>

      <section className="section section-dark">
        <div className={`container about-mission ${styles['about-mission']}`}>
          <div className={`about-mission__copy ${styles['about-mission__copy']}`}>
            <SectionHeading
              number="01"
              eyebrow="МІСІЯ"
              title={
                <>
                  Захищати Україну.
                  <br />
                  Зберігати життя.
                </>
              }
            />
            <p className="mission-lead">
              Поєднуємо інженерне мислення, відповідальність і силу команди. Основа роботи з безпілотними системами —
              підготовка, довіра й фаховість.
            </p>

            <span className={`eyebrow about-mission__motto ${styles['about-mission__motto']}`}>
              HUMAN FIRST. TECHNOLOGY FORWARD.
            </span>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading number="02" eyebrow="НАПРЯМИ" title="Різні компетенції. Єдина система." />
        <div className={`direction-grid direction-grid--four about-directions ${styles['about-directions']}`}>
          {aboutDirections.map(({ title, subtitle, description }, index) => (
            <article className="direction-card" key={title}>
              <span className="index">0{index + 1} / UAS</span>
              <span className="direction-card__mark" aria-hidden="true">
                ＋
              </span>
              <h3>{title}</h3>
              <p className="direction-card__subtitle">{subtitle}</p>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading number="03" eyebrow="КОМАНДА ТА ЦІННОСТІ" title="Сильна команда — це довіра." />
          <div className={`about-values ${styles['about-values']}`}>
            <PhotoPanel src={engineer} alt="Ілюстративне фото фахівчині у майстерні" label="ЛЮДИ / ІНЖЕНЕРНА КОМАНДА" />
            <div className={`about-values__copy ${styles['about-values__copy']}`}>
              <p className="mission-lead">
                Оператори, інженери, аналітики й фахівці підтримки доповнюють одне одного. Тут важливий не гучний титул,
                а готовність вчитися й працювати разом.
              </p>
              <div className="value-list">
                {principles.map(({ number, title, description }) => (
                  <article className="value-list__item" key={number}>
                    <span className="index">{number}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="join-panel">
          <div>
            <div className="eyebrow">ТВІЙ ДОСВІД МОЖЕ СТАТИ ЧАСТИНОЮ СПІЛЬНОЇ СПРАВИ</div>
            <h2>Знайди свою роль у MARA.</h2>
            <p>Від першої розмови — до зрозумілого напряму й підготовки.</p>
          </div>
          <ButtonLink to="/join">
            Перейти до рекрутингу <span aria-hidden="true">↗</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
