import styles from './ArchiveGrid.module.css'
import { useMemo, useState } from 'react'
import StoryCard from './StoryCard.jsx'

function ArchiveGrid({ items, categories, kind, pageSize = 6, featured, eyebrow, title }) {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [page, setPage] = useState(1)
  const filteredItems = useMemo(
    () => activeCategory === categories[0] ? items : items.filter((item) => item.category === activeCategory),
    [activeCategory, categories, items],
  )
  const pageCount = Math.max(1, Math.ceil(filteredItems.length / pageSize))
  const visibleItems = filteredItems.slice((page - 1) * pageSize, page * pageSize)

  const selectCategory = (category) => {
    setActiveCategory(category)
    setPage(1)
  }

  return (
    <>
      <div className={`filter-bar ${styles['filter-bar']}`} aria-label={`Фільтр ${kind.toLowerCase()}`}>
        <div className={`filter-bar__buttons ${styles['filter-bar__buttons']}`}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={category === activeCategory ? 'is-active' : ''}
              aria-pressed={category === activeCategory}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className={`filter-bar__count ${styles['filter-bar__count']}`}>{String(filteredItems.length).padStart(2, '0')} МАТЕРІАЛІВ</span>
      </div>
      {featured}
      <div className={`archive-heading ${styles['archive-heading']}`}>
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h2>{title}</h2>}
        </div>
        <span className="index">{String(page).padStart(2, '0')} / {String(pageCount).padStart(2, '0')}</span>
      </div>
      <div className="stories-grid archive-grid">
        {visibleItems.map((item) => <StoryCard key={item.slug} story={item} />)}
      </div>
      {filteredItems.length === 0 && <p className={`empty-state ${styles['empty-state']}`}>За цією темою поки немає матеріалів.</p>}
      {pageCount > 1 && (
        <nav className={`pagination ${styles['pagination']}`} aria-label="Сторінки матеріалів">
          <button type="button" aria-label="Попередня сторінка" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>←</button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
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
          <button type="button" aria-label="Наступна сторінка" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}>→</button>
        </nav>
      )}
    </>
  )
}

export default ArchiveGrid
