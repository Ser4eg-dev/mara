import { Link } from 'react-router-dom'
import styles from './StoryCard.module.css'

function StoryCard({ story, featured = false }) {
  return (
    <article className={`story-card ${styles['story-card']}${featured ? ` story-card--featured ${styles['story-card--featured']}` : ''}`}>
      <Link className={`story-card__image ${styles['story-card__image']}`} to={`/blog/${story.slug}`} aria-label={`Читати: ${story.title}`}>
        <img src={story.image} alt={story.imageAlt} loading="lazy" />
        <span className={`story-card__arrow ${styles['story-card__arrow']}`} aria-hidden="true">↗</span>
      </Link>
      <div className={`story-card__body ${styles['story-card__body']}`}>
        <div className="story-card__meta">
          <span>{story.category}</span>
          <time>{story.date}</time>
          {featured && story.readTime && <span>{story.readTime}</span>}
        </div>
        <h3><Link to={`/blog/${story.slug}`}>{story.title}</Link></h3>
        <p>{story.summary}</p>
        <Link className="text-link" to={`/blog/${story.slug}`}>
          {featured ? 'Читати матеріал' : story.type === 'blog' ? `Читати / ${story.readTime}` : 'Читати'} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

export default StoryCard
