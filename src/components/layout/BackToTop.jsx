import { useEffect, useState } from 'react'
import styles from './BackToTop.module.css'

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible((visible) => {
        const shouldBeVisible = window.scrollY > 480
        return visible === shouldBeVisible ? visible : shouldBeVisible
      })
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  function scrollToTop() {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth'

    window.scrollTo({ top: 0, behavior })
  }

  if (!isVisible) return null

  return (
    <button className={styles['back-to-top']} type="button" aria-label="Повернутися нагору" onClick={scrollToTop}>
      <span aria-hidden="true">↑</span>
    </button>
  )
}

export default BackToTop
