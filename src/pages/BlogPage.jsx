import { useRef, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { videos } from '../data/content.js';
import styles from './BlogPage.module.css';

const allCategory = 'Усі відео';
const categories = [allCategory, ...new Set(videos.map(video => video.category))];

const channels = [
  { name: 'Telegram', href: 'https://t.me/', text: 'Короткі відео та новини команди першими.' },
  { name: 'Instagram', href: 'https://instagram.com/', text: 'Люди, будні та кадри з підготовки.' },
  { name: 'YouTube', href: 'https://youtube.com/', text: 'Повні сюжети, інтерв’ю та розмови з фахівцями.' }
];

const principles = [
  { title: 'Без локацій', text: 'Не показуємо позиції, маршрути й орієнтири, за якими можна визначити місце.' },
  { title: 'Зі згодою', text: 'Обличчя, позивні та особисті історії з’являються лише з дозволу людини.' },
  { title: 'Із затримкою', text: 'Матеріали проходять перевірку й публікуються тоді, коли це безпечно.' }
];

const needs = ['Комплектуючі для FPV', 'Акумулятори й зарядні станції', 'Засоби зв’язку', 'Інструменти для майстерні'];

function BlogPage() {
  const [category, setCategory] = useState(allCategory);
  const [selectedId, setSelectedId] = useState(videos[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef(null);
  const selected = videos.find(video => video.id === selectedId);
  const visibleVideos = category === allCategory ? videos : videos.filter(video => video.category === category);

  function selectVideo(id) {
    setSelectedId(id);
    setIsPlaying(false);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    playerRef.current?.scrollIntoView({ behavior, block: 'start' });
  }

  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">МЕДІА MARA</div>
        <h1>
          Робота дронів.
          <br />
          <span className="title-accent">Реальна увага.</span>
        </h1>
        <p>Відео про роботу безпілотних систем і людей за ними, короткий контекст та офіційні канали.</p>
      </PageHero>

      <section className="section section-dark">
        <div className="container">
          <div className={styles.feature} ref={playerRef}>
            <div className={styles.player}>
              {isPlaying && selected.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?autoplay=1`}
                  title={selected.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                />
              ) : (
                <>
                  <img src={selected.image} alt="" />
                  <button
                    type="button"
                    className={styles.play}
                    aria-label={`Дивитися: ${selected.title}`}
                    onClick={() => setIsPlaying(true)}
                  >
                    ▶
                  </button>
                  <span className={styles.badge} role="status">
                    {isPlaying
                      ? 'ДЕМО: ВІДЕО ЩЕ НЕ ДОДАНО'
                      : `${selected.youtubeId ? 'ВІДЕО' : 'ДЕМО-ВІДЕО'} / ${selected.duration}`}
                  </span>
                </>
              )}
            </div>
            <div className={styles.summary}>
              <span className="eyebrow">{selected.category.toUpperCase()}</span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <span className={styles.duration}>ТРИВАЛІСТЬ {selected.duration}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading
          number="01"
          eyebrow="АРХІВ"
          title="Дивись більше."
          description="Обери напрям і сюжет — він відкриється у програвачі вище."
        />
        <div className={styles.filters} role="group" aria-label="Фільтр відео">
          {categories.map(item => (
            <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <ul className={styles.grid}>
          {visibleVideos.map(video => (
            <li key={video.id}>
              <button
                type="button"
                className={styles.card}
                aria-current={video.id === selectedId ? 'true' : undefined}
                onClick={() => selectVideo(video.id)}
              >
                <span className={styles.thumb}>
                  <img src={video.image} alt="" loading="lazy" />
                  <span className={styles.time}>{video.duration}</span>
                </span>
                <span className="index">{video.category.toUpperCase()}</span>
                <span className={styles.title}>{video.title}</span>
                <span className={styles.text}>{video.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading number="02" eyebrow="СОЦМЕРЕЖІ" title="Залишайся на зв’язку." />
          <div className={styles.cards}>
            {channels.map(({ name, href, text }) => (
              <a className={styles.channel} href={href} key={name} target="_blank" rel="noreferrer">
                <span className="index">ДЕМО-ПОСИЛАННЯ</span>
                <h3>
                  {name} <span aria-hidden="true">↗</span>
                </h3>
                <p>{text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading number="03" eyebrow="БЕЗПЕКА ПУБЛІКАЦІЙ" title="Що залишається за кадром." />
        <div className={styles.cards}>
          {principles.map(({ title, text }) => (
            <article className={styles.principle} key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className={`container ${styles.donate}`}>
          <div>
            <span className="eyebrow">ПІДТРИМКА / ДЕМО</span>
            <h2>Банка для підтримки.</h2>
            <p>Офіційне посилання на банку має бути додане після підтвердження реквізитів.</p>
            <a className="button" href="https://send.monobank.ua/" target="_blank" rel="noreferrer">
              Демо-банка ↗
            </a>
          </div>
          <div>
            <h3>На що потрібна підтримка</h3>
            <ul>
              {needs.map(need => (
                <li key={need}>{need}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogPage;
