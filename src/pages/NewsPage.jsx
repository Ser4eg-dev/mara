import styles from './NewsPage.module.css'
import PageHero from '../components/PageHero.jsx'
import ArchiveGrid from '../components/ArchiveGrid.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import StoryCard from '../components/StoryCard.jsx'
import { newsItems } from '../data/content.js'

const categories = ['Усі матеріали', 'Підготовка', 'Технології', 'Команда', 'Партнерство']

function NewsPage() {
  const [featuredStory, ...archiveItems] = newsItems

  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ПУБЛІЧНІ ОНОВЛЕННЯ</div>
        <h1>У фокусі —<br /><span className="title-accent">головне</span></h1>
        <p>Підготовка, технології та командна робота. Публічні матеріали про те, з чого складається спільна справа.</p>
      </PageHero>
      <section className="section section-dark">
        <div className="container">
          <DemoNotice>Демонстраційні редакційні матеріали. Події й дати наведено як приклад; зображення ілюстративні.</DemoNotice>
          <ArchiveGrid
            items={archiveItems}
            categories={categories}
            kind="Новин"
            eyebrow="ОСТАННІ МАТЕРІАЛИ"
            featured={(
              <div className={`featured-news ${styles['featured-news']}`}>
                <StoryCard story={featuredStory} featured />
                <div className={`featured-news__label ${styles['featured-news__label']}`}>
                  <span className="eyebrow">У ФОКУСІ / РЕДАКЦІЙНИЙ ВИБІР</span>
                  <span className="index">ДЕМО-МАТЕРІАЛ / БЕЗ ОПЕРАТИВНИХ ВІДОМОСТЕЙ</span>
                </div>
              </div>
            )}
          />
        </div>
      </section>
    </>
  )
}

export default NewsPage
