import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { vacancies } from '../data/content.js';
import styles from './JoinPage.module.css';

const directions = ['Усі напрямки', ...new Set(vacancies.map(vacancy => vacancy.direction))];
const pageSize = 6;

function JoinPage() {
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState('Усі напрямки');
  const [page, setPage] = useState(1);
  const visibleVacancies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return vacancies.filter(vacancy => {
      const matchesDirection = direction === 'Усі напрямки' || vacancy.direction === direction;
      const matchesQuery =
        !normalizedQuery ||
        `${vacancy.title} ${vacancy.summary} ${vacancy.direction}`.toLowerCase().includes(normalizedQuery);

      return matchesDirection && matchesQuery;
    });
  }, [direction, query]);
  const pageCount = Math.max(1, Math.ceil(visibleVacancies.length / pageSize));
  const paginatedVacancies = visibleVacancies.slice((page - 1) * pageSize, page * pageSize);

  function updateQuery(event) {
    setQuery(event.target.value);
    setPage(1);
  }

  function updateDirection(event) {
    setDirection(event.target.value);
    setPage(1);
  }

  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ДОЛУЧИТИСЯ ДО КОМАНДИ</div>
        <h1>
          Знайди свою <span className="title-accent">роль.</span>
        </h1>
        <p>
          Доступні напрямки й демонстраційні вакансії для людей із різним досвідом. Обери роль, переглянь вимоги й
          перевір демо-анкету.
        </p>
      </PageHero>

      <section className="section section-dark">
        <div className="container">
          <div className={`vacancy-toolbar ${styles['vacancy-toolbar']}`}>
            <label>
              Пошук вакансії
              <input type="search" value={query} onChange={updateQuery} placeholder="Напрям, роль або навичка" />
            </label>
            <label>
              Напрямок
              <select value={direction} onChange={updateDirection}>
                {directions.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <div className={`vacancy-count ${styles['vacancy-count']}`}>
            ДОСТУПНО ВАКАНСІЙ: <span>{String(visibleVacancies.length).padStart(2, '0')}</span>
          </div>
          <div className={`vacancy-grid ${styles['vacancy-grid']}`}>
            {paginatedVacancies.map(vacancy => (
              <article className={`vacancy-card ${styles['vacancy-card']}`} key={vacancy.slug}>
                <div className={`vacancy-card__top ${styles['vacancy-card__top']}`}>
                  <span className="index">{vacancy.direction.toUpperCase()}</span>
                  <span className={`vacancy-card__status ${styles['vacancy-card__status']}`}>ДЕМО / ДОСТУПНО</span>
                </div>
                <h2>{vacancy.title}</h2>
                <p>{vacancy.summary}</p>
                <div className={`vacancy-card__meta ${styles['vacancy-card__meta']}`}>
                  <span>{vacancy.location}</span>
                  <span>{vacancy.employment}</span>
                </div>
                <Link className="text-link" to={`/join/${vacancy.slug}`}>
                  Детальніше про вакансію <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
          {visibleVacancies.length === 0 && (
            <p className={styles['empty-state']}>За цими критеріями вакансій не знайдено.</p>
          )}
          {pageCount > 1 && (
            <nav className={`pagination ${styles['pagination']}`} aria-label="Сторінки вакансій">
              <button
                type="button"
                aria-label="Попередня сторінка"
                disabled={page === 1}
                onClick={() => setPage(current => current - 1)}
              >
                ←
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map(pageNumber => (
                <button
                  type="button"
                  key={pageNumber}
                  className={page === pageNumber ? 'is-active' : ''}
                  aria-label={`Сторінка ${pageNumber}`}
                  aria-current={page === pageNumber ? 'page' : undefined}
                  onClick={() => setPage(pageNumber)}
                >
                  {String(pageNumber).padStart(2, '0')}
                </button>
              ))}
              <button
                type="button"
                aria-label="Наступна сторінка"
                disabled={page === pageCount}
                onClick={() => setPage(current => current + 1)}
              >
                →
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}

export default JoinPage;
