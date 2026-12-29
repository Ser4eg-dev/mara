import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import BackToTop from './BackToTop.jsx'
import QuickContact from './QuickContact.jsx'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'
import { getSeo } from '../../data/seo.js'

function SiteLayout() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const { title, description } = getSeo(path)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    // The canonical tag only exists in the production build.
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(path, canonical.href).href
  }, [pathname])

  // `key` re-runs the scroll when the same link (e.g. /#apply) is clicked again.
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView({ behavior: 'smooth' })
      // Focus shows a result even when the form is already on screen; skipped on touch to keep the keyboard closed.
      if (window.matchMedia('(pointer: fine)').matches) {
        target?.querySelector('form input')?.focus({ preventScroll: true })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash, key])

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
      // A ratio threshold would never be met by sections much taller than the viewport.
    }, { threshold: 0, rootMargin: '0px 0px -48px 0px' })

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
      <QuickContact />
    </>
  )
}

export default SiteLayout
