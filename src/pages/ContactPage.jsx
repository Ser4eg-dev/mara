import styles from './ContactPage.module.css';
import PageHero from '../components/PageHero.jsx';
import { ButtonLink } from '../components/Button.jsx';
import { Link } from 'react-router-dom';
import PhotoPanel from '../components/PhotoPanel.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import engineer from '../assets/design/engineer.jpg';

function ContactPage() {
  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ОФІЦІЙНІ КАНАЛИ</div>
        <h1>
          Наступний крок —<br />
          <span className="title-accent">офіційний канал.</span>
        </h1>
        <p>
          Для звернень щодо рекрутингу чи співпраці перевіряй контакти на офіційних ресурсах 66-ї окремої механізованої
          бригади.
        </p>
      </PageHero>
      <section className="section section-dark">
        <div className={`container contact-page ${styles['contact-page']}`}>
          <PhotoPanel
            src={engineer}
            alt="Ілюстративне фото фахівчині у майстерні"
            label="ЛЮДИ / ІЛЮСТРАТИВНЕ ЗОБРАЖЕННЯ"
            className={`contact-page__photo ${styles['contact-page__photo']}`}
          />
          <div>
            <SectionHeading eyebrow="ДЛЯ ЗАГАЛЬНИХ ЗВЕРНЕНЬ" title="Перевіряй адресу перед зверненням." />
            <p className="mission-lead">
              У цьому макеті навмисно не вказані прямі контакти: вони потребують підтвердження.
            </p>

            <ButtonLink to="/join">
              Дізнатися про рекрутинг <span aria-hidden="true">↗</span>
            </ButtonLink>
            <Link className="text-link" to="/partnership">
              Інформація про партнерство <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
