import { Link, useLocation } from 'react-router-dom'
import { vacancies } from '../data/content.js'
import styles from './Breadcrumbs.module.css'

const pageCrumbs = {
  '/about': { label: 'Про підрозділ' },
  '/analytics': { label: 'Аналітика' },
  '/join': { label: 'Вакансії' },
  '/blog': { label: 'Блог' },
  '/partnership': { label: 'Партнерство' },
  '/contact': { label: 'Контакти' },
  '/privacy': { label: 'Конфіденційність' },
}

function getBreadcrumbs(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return []

  const vacancyMatch = path.match(/^\/join\/([^/]+)$/)
  if (vacancyMatch) {
    const vacancy = vacancies.find((item) => item.slug === vacancyMatch[1])
    return [
      { label: 'Головна', to: '/' },
      { label: 'Вакансії', to: '/join' },
      { label: vacancy?.title ?? 'Вакансію не знайдено' },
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
