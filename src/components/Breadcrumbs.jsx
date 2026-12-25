import { Link, useLocation } from 'react-router-dom'
import { blogItems, newsItems } from '../data/content.js'
import styles from './Breadcrumbs.module.css'

const pageCrumbs = {
  '/about': { label: 'Про підрозділ' },
  '/news': { label: 'Новини' },
  '/analytics': { label: 'Аналітика' },
  '/join': { label: 'Рекрутинг' },
  '/blog': { label: 'Блог' },
  '/partnership': { label: 'Партнерство' },
  '/contact': { label: 'Контакти' },
  '/privacy': { label: 'Конфіденційність' },
}

function getBreadcrumbs(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return []

  const storyMatch = path.match(/^\/blog\/([^/]+)$/)
  if (storyMatch) {
    const story = [...blogItems, ...newsItems].find((item) => item.slug === storyMatch[1])
    const parent = story?.type === 'news'
      ? { label: 'Новини', to: '/news' }
      : { label: 'Блог', to: '/blog' }

    return [
      { label: 'Головна', to: '/' },
      parent,
      { label: story?.title ?? 'Матеріал не знайдено' },
    ]
  }

  return [
    { label: 'Головна', to: '/' },
    pageCrumbs[path] ?? { label: 'Сторінку не знайдено' },
  ]
}

function Breadcrumbs() {
  const { pathname } = useLocation()
  const items = getBreadcrumbs(pathname)

  if (items.length === 0) return null

  return (
    <nav className={styles.breadcrumbs} aria-label="Хлібні крихти">
      <ol>
        {items.map(({ label, to }) => (
          <li key={`${to ?? 'current'}-${label}`}>
            {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
