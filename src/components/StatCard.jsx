import { useEffect, useRef, useState } from 'react'
import styles from './StatCard.module.css'

function StatCard({ value, unit, description }) {
  const finalValue = String(value)
  const targetValue = Number(finalValue)
  const cardRef = useRef(null)
  const [displayValue, setDisplayValue] = useState(finalValue)

  useEffect(() => {
    if (
      !cardRef.current
      || !Number.isFinite(targetValue)
      || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let animationFrame = 0
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return

      observer.disconnect()
      const startTime = performance.now()
      const animate = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / 900, 1)
        const easedProgress = 1 - ((1 - progress) ** 3)
        const currentValue = Math.round(targetValue * easedProgress)
        setDisplayValue(String(currentValue).padStart(finalValue.length, '0'))

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate)
        }
      }

      setDisplayValue('0'.padStart(finalValue.length, '0'))
      animationFrame = window.requestAnimationFrame(animate)
    }, { threshold: 0.35 })

    observer.observe(cardRef.current)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(animationFrame)
    }
  }, [finalValue, targetValue])

  return (
    <div className={`stat-card ${styles['stat-card']}`} ref={cardRef}>
      <strong aria-label={finalValue}>{displayValue}</strong><span>{unit}</span><small>{description}</small>
    </div>
  )
}

export default StatCard
