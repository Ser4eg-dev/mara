import styles from './StoryPage.module.css'
import PageHero from '../components/PageHero.jsx'
import { ButtonLink } from '../components/Button.jsx'
import { Link, useParams } from 'react-router-dom'
import DemoNotice from '../components/DemoNotice.jsx'
import PhotoPanel from '../components/PhotoPanel.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import StoryCard from '../components/StoryCard.jsx'
import { blogItems, newsItems } from '../data/content.js'
import engineeringTeam from '../assets/design/engineering-team.jpg'

function StoryPage() {
  const { slug } = useParams()
  const story = [...blogItems, ...newsItems].find((item) => item.slug === slug)

  if (!story) {
    return (
      <PageHero className="not-found">
        <div className="eyebrow">МАТЕРІАЛ НЕ ЗНАЙДЕНО</div>
        <h1>Цієї історії<br /><span className="title-accent">не знайдено.</span></h1>
        <p>Повернись до журналу MARA й обери інший матеріал.</p>
        <ButtonLink to="/blog">Повернутися до блогу <span aria-hidden="true">↗</span></ButtonLink>
      </PageHero>
    )
  }

  const content = story.content ?? [
    { heading: 'Про матеріал', paragraphs: [story.summary, 'Цей матеріал має демонстраційний редакційний характер. Він не є звітом про реальну діяльність, не містить оперативних відомостей і не описує конкретних військовослужбовців.'] },
    { heading: 'Люди й командна робота', paragraphs: ['Досвід, уважність і готовність учитися допомагають різним фахівцям працювати разом. Кожна роль доповнює спільну справу й підтримує розвиток команди.'] },
  ]
  const related = story.slug === 'tochnist-tse-zvychka'
    ? [
        blogItems.find((item) => item.slug === 'dovira-tehnologiia'),
        { ...newsItems.find((item) => item.slug === 'navchannia-kultura-bezpeky'), summary: 'Про уважність, запитання та відповідальність.' },
        blogItems.find((item) => item.slug === 'nova-rol-dosvid'),
      ]
    : blogItems.filter((item) => item.slug !== story.slug).slice(0, 3)

  return (
    <>
      <PageHero variant="article">
        <div className="eyebrow">РЕДАКЦІЙНИЙ МАТЕРІАЛ / {story.category.toUpperCase()}</div>
        <h1>{story.title}</h1>
        <p>{story.summary}</p>
        <div className={`article-meta ${styles['article-meta']}`}><span>{story.category.toUpperCase()}</span><time>{story.date}</time><span>{story.readTime || '6 хв'} ЧИТАННЯ</span><span>РЕДАКЦІЙНИЙ КОНЦЕПТ MARA</span></div>
      </PageHero>
      <section className="section section-dark">
        <div className={`container article-container ${styles['article-container']}`}>
          <PhotoPanel
            src={story.image}
            alt={story.imageAlt}
            label={story.slug === 'tochnist-tse-zvychka' ? 'МАЙСТЕРНЯ / ІЛЮСТРАТИВНЕ ФОТО, НЕ ДОКУМЕНТАЦІЯ РЕАЛЬНИХ ПРОЦЕСІВ MARA' : 'ІЛЮСТРАТИВНЕ ФОТО / НЕ ДОКУМЕНТАЦІЯ РЕАЛЬНИХ ПРОЦЕСІВ MARA'}
            className={`article-cover ${styles['article-cover']}`}
          />
          <DemoNotice>Демонстраційна редакційна стаття. Описані ситуації узагальнені; це не свідчення конкретних військових, не тактичні інструкції та не звіт про роботу підрозділу.</DemoNotice>
          <div className={`article-layout ${styles['article-layout']}`}>
            <aside className={`article-toc ${styles['article-toc']}`}>
              <span className="eyebrow">У ЦЬОМУ МАТЕРІАЛІ</span>
              {content.map(({ heading }, index) => <a href={`#section-${index + 1}`} key={heading}>{String(index + 1).padStart(2, '0')} / {heading}</a>)}
              <p className="index">ЛИШЕ ПУБЛІЧНА ІНФОРМАЦІЯ</p>
              {story.tocNote && <p className={`article-toc__note ${styles['article-toc__note']}`}>{story.tocNote}</p>}
            </aside>
            <article className={`article-body ${styles['article-body']}`}>
              {story.lead && <p className={`article-intro ${styles['article-intro']}`}>{story.lead}</p>}
              {content.map(({ heading, paragraphs }, index) => (
                <section id={`section-${index + 1}`} key={heading}>
                  <h2>{heading}</h2>
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {index === 1 && (
                    <>
                      <blockquote>«Надійність — не окремий результат. Це спосіб працювати разом щодня.»<small>РЕДАКЦІЙНА ТЕЗА / НЕ ЦИТАТА КОНКРЕТНОЇ ЛЮДИНИ</small></blockquote>
                      <PhotoPanel src={engineeringTeam} alt="Ілюстративне зображення командної взаємодії" label="КОМАНДНА ВЗАЄМОДІЯ / ІЛЮСТРАТИВНЕ ЗОБРАЖЕННЯ" className={`article-inline-photo ${styles['article-inline-photo']}`} />
                    </>
                  )}
                </section>
              ))}
              <p className={`article-outro ${styles['article-outro']}`}>Технології змінюються. Уважність, довіра й готовність навчатися залишаються основою відповідальної роботи.</p>
              <div className={`article-topics ${styles['article-topics']}`}>ТЕМИ / {story.category.toUpperCase()} · КОМАНДА · КУЛЬТУРА ЯКОСТІ</div>
              <Link className="text-link" to={story.type === 'news' ? '/news' : '/blog'}>
                ← {story.type === 'news' ? 'Усі новини' : 'Усі матеріали журналу'}
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading eyebrow="ПРОДОВЖИТИ ЧИТАННЯ" title="Пов’язані матеріали" />
        <div className="stories-grid stories-grid--three">{related.map((item) => <StoryCard key={item.slug} story={item} />)}</div>
      </section>
    </>
  )
}

export default StoryPage
