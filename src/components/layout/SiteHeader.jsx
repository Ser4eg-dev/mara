import styles from './SiteHeader.module.css'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation } from '../../data/content.js'
import BrandMark from './BrandMark.jsx'

const homeSectionByPath = {
  '/about': 'about',
  '/join': 'recruiting',
  '/analytics': 'analytics',
  '/contact': 'apply',
}

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeHomeSection, setActiveHomeSection] = useState('')
  const location = useLocation()
  const [menuLocation, setMenuLocation] = useState(location)
  const isHome = location.pathname === '/'

  if (menuLocation !== location) {
    setMenuLocation(location)
    setIsMenuOpen(false)
  }

  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return

    const sections = Object.values(homeSectionByPath)
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const getActivationLine = () => Math.round(window.innerHeight * 0.42)

    const updateActiveSection = () => {
      const activationLine = getActivationLine()
      const activeSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= activationLine && bounds.bottom > activationLine
      })

      setActiveHomeSection(activeSection?.id ?? '')
    }

    let observer
    const observeSections = () => {
      observer?.disconnect()
      // A 1px band on the activation line, so every crossing triggers an update.
      const topMargin = getActivationLine()
      const bottomMargin = window.innerHeight - topMargin - 1
      observer = new IntersectionObserver(updateActiveSection, {
        rootMargin: `-${topMargin}px 0px -${bottomMargin}px 0px`,
      })
      sections.forEach((section) => observer.observe(section))
    }

    observeSections()
    window.addEventListener('resize', observeSections)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
    }
  }, [isHome])

  return (
    <header
      className={`site-header ${styles['site-header']}`}
      onKeyDown={(event) => { if (event.key === 'Escape') setIsMenuOpen(false) }}
    >
      <div className={`concept-bar ${styles['concept-bar']}`}>
        <div className={`container concept-bar__inner ${styles['concept-bar__inner']}`}>
          <span>
            {isHome ? (
              <>
                <span className={`concept-bar__home-desktop ${styles['concept-bar__home-desktop']}`}>КОНЦЕПТУАЛЬНИЙ ПІДРОЗДІЛ / ДЕМОНСТРАЦІЙНИЙ САЙТ</span>
                <span className={`concept-bar__home-compact ${styles['concept-bar__home-compact']}`}>ДЕМО-МАТЕРІАЛИ / ПУБЛІЧНА ІНФОРМАЦІЯ</span>
              </>
            ) : 'ДЕМО-МАТЕРІАЛИ / ПУБЛІЧНА ІНФОРМАЦІЯ'}
          </span>
          <span className={`concept-bar__disclaimer ${styles['concept-bar__disclaimer']}`}>ЛИШЕ ПУБЛІЧНА ІНФОРМАЦІЯ</span>
          <span className={`concept-bar__locale ${styles['concept-bar__locale']}`}>UA</span>
        </div>
      </div>
      <div className={`container nav ${styles['nav']}`}>
        <NavLink className={`brand ${styles['brand']}`} to="/" aria-label="MARA — на головну">
          <BrandMark />
          <span className={`brand-copy ${styles['brand-copy']}`}>Батальйон безпілотних систем</span>
        </NavLink>

        <nav className={`nav-links ${styles['nav-links']}${isMenuOpen ? ' is-open' : ''}`} id="site-menu" aria-label="Головна навігація">
          {navigation.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => (
                isActive || (isHome && activeHomeSection === homeSectionByPath[to]) ? 'active' : ''
              )}
              aria-current={isHome && activeHomeSection === homeSectionByPath[to] ? 'location' : undefined}
            >
              {label}
            </NavLink>
          ))}
          <Link className={`nav-action nav-action--mobile ${styles['nav-action']} ${styles['nav-action--mobile']}`} to="/#apply">Долучитися <span aria-hidden="true">↗</span></Link>
        </nav>

        <span className={`nav-locale ${styles['nav-locale']}`} aria-label="Українська мова">UA</span>
        <Link className={`nav-action nav-action--desktop ${styles['nav-action']} ${styles['nav-action--desktop']}`} to="/#apply">
          Долучитися <span aria-hidden="true">↗</span>
        </Link>

        <button
          className={`menu-toggle ${styles['menu-toggle']}`}
          type="button"
          aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{isMenuOpen ? '×' : '☰'}</span>
        </button>
      </div>
      <nav className={`container subnav ${styles['subnav']}`} aria-label="Швидка навігація">
        <NavLink to="/">Головна</NavLink>
        <Link className={`subnav__action ${styles['subnav__action']}`} to="/#apply">Долучитися <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  )
}

export default SiteHeader
