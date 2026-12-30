import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import DemoCandidateForm from '../components/DemoCandidateForm.jsx';
import { vacancies } from '../data/content.js';
import styles from './VacancyPage.module.css';

function VacancyPage() {
  const { slug } = useParams();
  const vacancy = vacancies.find(item => item.slug === slug);

  if (!vacancy) {
    return (
      <PageHero className="not-found">
        <div className="eyebrow">ВАКАНСІЮ НЕ ЗНАЙДЕНО</div>
        <h1>
          Цієї вакансії
          <br />
          <span className="title-accent">не знайдено.</span>
        </h1>
        <p>Повернися до списку доступних напрямків і обери іншу роль.</p>
        <Link className="text-link" to="/join">
          До всіх вакансій <span aria-hidden="true">↗</span>
        </Link>
      </PageHero>
    );
  }

  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ВАКАНСІЇ / {vacancy.direction.toUpperCase()}</div>
        <h1>{vacancy.title}</h1>
        <p>{vacancy.summary}</p>
      </PageHero>
      <section className="section section-dark">
        <div className={`container vacancy-detail ${styles['vacancy-detail']}`}>
          <div className={`vacancy-detail__copy ${styles['vacancy-detail__copy']}`}>
            <h2>Про роль</h2>
            <p>{vacancy.description}</p>
            <h2>Основні обов’язки</h2>
            <ul>
              {vacancy.responsibilities.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Вимоги</h2>
            <ul>
              {vacancy.requirements.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Умови</h2>
            <ul>
              {vacancy.conditions.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside className={`vacancy-detail__aside ${styles['vacancy-detail__aside']}`}>
            <div className={`vacancy-detail__meta ${styles['vacancy-detail__meta']}`}>
              <span className="index">{vacancy.direction.toUpperCase()}</span>
              <span>{vacancy.location}</span>
              <span>{vacancy.employment}</span>
            </div>
            <DemoCandidateForm key={vacancy.slug} defaultRole={vacancy.title} />
          </aside>
        </div>
      </section>
    </>
  );
}

export default VacancyPage;
