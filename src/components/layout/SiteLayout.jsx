import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import BackToTop from './BackToTop.jsx'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'
import { blogItems, newsItems } from '../../data/content.js'

const pageTitles = {
  '/': 'MARA — Батальйон безпілотних систем',
  '/about': 'Про нас — MARA',
  '/news': 'Новини — MARA',
  '/analytics': 'Аналітика — MARA',
  '/blog': 'Блог — MARA',
  '/join': 'Рекрутинг — MARA',
  '/recruiting': 'Рекрутинг — MARA',
  '/partnership': 'Партнерство — MARA',
  '/contact': 'Контакти — MARA',
  '/privacy': 'Політика конфіденційності — MARA',
}

function SiteLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const story = pathname.startsWith('/blog/')
      ? [...blogItems, ...newsItems].find((item) => pathname === `/blog/${item.slug}`)
      : undefined
    document.title = story
      ? `${story.title} — MARA`
      : pageTitles[pathname] ?? 'Сторінку не знайдено — MARA'
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  useEffect(() => {
    if (
      !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const sections = document.querySelectorAll('main .section, main .page-hero')
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        entry.target.classList.add('is-revealed')
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    sections.forEach((section) => {
      section.classList.add('scroll-reveal')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">Перейти до вмісту</a>
      <SiteHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}

export default SiteLayout
