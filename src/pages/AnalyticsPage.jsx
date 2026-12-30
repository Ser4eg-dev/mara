import styles from './AnalyticsPage.module.css';
import PageHero from '../components/PageHero.jsx';
import { useState } from 'react';
import ModuleChart from '../components/ModuleChart.jsx';
import MonthChart from '../components/MonthChart.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import SegmentedControl from '../components/SegmentedControl.jsx';
import StatCard from '../components/StatCard.jsx';
import { analyticsModules, analyticsMonths, vacancies, vacancyDirections } from '../data/content.js';

function AnalyticsPage() {
  const [detail, setDetail] = useState('Квартал');

  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ВІДКРИТА АНАЛІТИКА</div>
        <h1>
          Системність <span className="title-accent">у цифрах</span>
        </h1>
        <p>
          Публічна зведена статистика: як може виглядати підготовка в структурованій моделі. Зрозумілі показники,
          відкриті пояснення та жодних оперативних відомостей.
        </p>
      </PageHero>
      <section className="section section-dark">
        <div className="container">
          <div className={`analytics-toolbar ${styles['analytics-toolbar']}`}>
            <div>
              <span className="eyebrow">ОБРАНИЙ ПЕРІОД / ДЕМО</span>
              <strong>Квітень — червень 2026</strong>
            </div>
            <SegmentedControl value={detail} onChange={setDetail} />
          </div>

          <div className={`stats-grid stats-grid--analytics ${styles['stats-grid--analytics']}`}>
            <StatCard value="180" unit="ГОД" description="Умовна програма підготовки" />
            <StatCard
              value={String(vacancies.length)}
              unit="ВАКАНСІЙ"
              description={`Демо-каталог: ${vacancyDirections.length} напрямів`}
            />
            <StatCard value="04" unit="МОДУЛІ" description="У структурі навчання" />
            <StatCard value="100" unit="%" description="Сума навчальних модулів" />
          </div>

          <div className={`analytics-detail-grid ${styles['analytics-detail-grid']}`}>
            <div className="analytics-panel">
              <span className="eyebrow">01 / СТРУКТУРА / 100%</span>
              <h2>З чого складається підготовка</h2>
              <p className="analytics-panel__description">
                Частка кожного модуля в умовній програмі на 180 годин. Сума чотирьох модулів — 100%.
              </p>
              <ModuleChart modules={analyticsModules} label="Умовна структура підготовки" showHours />
              <div className={`chart-axis ${styles['chart-axis']}`}>
                <span>0%</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
                <span>40%</span>
              </div>
            </div>

            <div className="analytics-panel month-panel">
              <span className="eyebrow">02 / ДИНАМІКА / ГОДИНИ</span>
              <h2>Час на розвиток</h2>
              <p className="analytics-panel__description">
                Ілюстративний розподіл 180 годин за трьома місяцями. Не фактичний графік занять.
              </p>
              <MonthChart months={analyticsMonths} label="Умовний розподіл навчальних годин за місяцями" large />
              <span className="analytics-panel__footnote">40 + 60 + 80 = 180 ГОДИН</span>
            </div>
          </div>

          <div className={`data-table-wrap ${styles['data-table-wrap']}`}>
            <div className={`data-table-heading ${styles['data-table-heading']}`}>
              <div>
                <div className="eyebrow">ДЕТАЛІЗАЦІЯ / {detail.toUpperCase()}</div>
                <h2>Ті самі дані — у деталях</h2>
              </div>
              <p>Таблиця дублює діаграму: кожну частку можна прочитати без порівняння довжини стовпчиків.</p>
            </div>
            <table
              className={`data-table analytics-table-desktop ${styles['data-table']} ${styles['analytics-table-desktop']}`}
            >
              <thead>
                <tr>
                  <th>Навчальний модуль</th>
                  <th>Частка</th>
                  <th>Тривалість</th>
                </tr>
              </thead>
              <tbody>
                {analyticsModules.map(({ title, percent, hours }) => (
                  <tr key={title}>
                    <td>{title}</td>
                    <td>{percent}%</td>
                    <td>{hours} год</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th>Разом</th>
                  <th>100%</th>
                  <th>180 год</th>
                </tr>
              </tfoot>
            </table>
            <div className={`analytics-table-mobile ${styles['analytics-table-mobile']}`}>
              {analyticsModules.map(({ title, percent, hours }) => (
                <article className={`analytics-table-card ${styles['analytics-table-card']}`} key={title}>
                  <h3>{title}</h3>
                  <div>
                    <span>Частка</span>
                    <strong>{percent}%</strong>
                  </div>
                  <div>
                    <span>Тривалість</span>
                    <strong>{hours} год</strong>
                  </div>
                </article>
              ))}
              <article
                className={`analytics-table-card analytics-table-card--total ${styles['analytics-table-card']} ${styles['analytics-table-card--total']}`}
              >
                <h3>Разом</h3>
                <div>
                  <span>Частка</span>
                  <strong>100%</strong>
                </div>
                <div>
                  <span>Тривалість</span>
                  <strong>180 год</strong>
                </div>
              </article>
            </div>
          </div>

          <div className={`context-grid ${styles['context-grid']}`}>
            <SectionHeading number="03" eyebrow="ЯК ЧИТАТИ ЦІ ДАНІ" title="Прозорість потребує контексту." />
            <div className={`context-cards ${styles['context-cards']}`}>
              <article>
                <h3>Джерело</h3>
                <p>
                  Редакційна демонстраційна модель, створена для дизайну інтерфейсу. Реальні дані підрозділу не
                  використовувалися.
                </p>
              </article>
              <article>
                <h3>Методика</h3>
                <p>Умовні 180 годин поділено на чотири модулі. Значення узгоджені між діаграмою й таблицею.</p>
              </article>
              <article>
                <h3>Межі публічності</h3>
                <p>
                  Не показуємо розташування, особовий склад, завдання, технічні характеристики або результати бойового
                  застосування.
                </p>
              </article>
            </div>
          </div>
          <p className="demo-note">ВЕРСІЯ МОДЕЛІ 01 / ПЕРІОД НАВЕДЕНО ДЛЯ ПРИКЛАДУ</p>
        </div>
      </section>
    </>
  );
}

export default AnalyticsPage;
