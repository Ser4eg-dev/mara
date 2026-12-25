import styles from './BlogPage.module.css'
import PageHero from '../components/PageHero.jsx'
import { Link } from 'react-router-dom'
import ArchiveGrid from '../components/ArchiveGrid.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import PhotoPanel from '../components/PhotoPanel.jsx'
import { blogItems } from '../data/content.js'

const categories = ['Усі теми', 'Люди', 'Культура', 'Інженерія', 'Підготовка']
const featuredSlugs = ['civilna-majsternia', 'operator-uvaha', 'simuliator-ta-navchannia', 'dovira-tehnologiia']

function BlogPage() {
  const featuredStory = blogItems.find((item) => item.slug === 'civilna-majsternia')
  const editorialPicks = featuredSlugs.slice(1).map((slug) => blogItems.find((item) => item.slug === slug))
  const archiveItems = blogItems.filter((item) => !featuredSlugs.includes(item.slug))

  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">ЖУРНАЛ MARA</div>
        <h1>За технологіями —<br /><span className="title-accent">люди</span></h1>
        <p>Журнал MARA про людей, культуру, інженерію та підготовку. Не лише про те, що ми робимо, а й про те, як мислимо.</p>
      </PageHero>
      <section className="section section-dark">
        <div className="container">
          <DemoNotice>Редакційний концепт: усі історії та зображення ілюстративні. Матеріали не містять реальних персональних чи оперативних відомостей.</DemoNotice>
          <ArchiveGrid
            items={archiveItems}
            categories={categories}
            kind="Блогу"
            pageSize={4}
            eyebrow="ЖУРНАЛ / ОСТАННІ МАТЕРІАЛИ"
            title="Досвід, яким варто ділитися"
            featured={(
              <div className={`blog-featured ${styles['blog-featured']}`}>
                <article className={`blog-featured__main ${styles['blog-featured__main']}`}>
                  <PhotoPanel src={featuredStory.image} alt={featuredStory.imageAlt} label="ЛЮДИ / ДЕМО-ІСТОРІЯ / 8 ХВ" />
                  <div className={`blog-featured__main-copy ${styles['blog-featured__main-copy']}`}>
                    <h2>{featuredStory.title}</h2>
                    <p>{featuredStory.summary}</p>
                    <Link className="text-link" to={`/blog/${featuredStory.slug}`}>Читати історію <span aria-hidden="true">↗</span></Link>
                  </div>
                </article>
                <aside className={`editorial-picks ${styles['editorial-picks']}`}>
                  <div className="eyebrow">ВИБІР РЕДАКЦІЇ</div>
                  {editorialPicks.map((item) => (
                    <article className={`editorial-pick ${styles['editorial-pick']}`} key={item.slug}>
                      <div className="story-card__meta"><span>{item.category} / {item.readTime.toUpperCase()}</span></div>
                      <h3><Link to={`/blog/${item.slug}`}>{item.title}</Link></h3>
                      <p>{item.summary}</p>
                      <Link className="text-link" to={`/blog/${item.slug}`}>Читати <span aria-hidden="true">↗</span></Link>
                    </article>
                  ))}
                </aside>
              </div>
            )}
          />
        </div>
      </section>
    </>
  )
}

export default BlogPage
