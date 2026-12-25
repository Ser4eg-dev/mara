import { useRef, useState } from 'react'
import styles from './Slider.module.css'
import { ButtonLink } from './Button.jsx'
import { heroSlides } from '../data/content.js'

function Slider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const slide = heroSlides[activeIndex]
  const titleLines = slide.title.split('. ').map((line, index, lines) => (
    index < lines.length - 1 ? `${line}.` : line
  ))
  const touchStart = useRef(null)

  function showSlide(index) {
    setActiveIndex((index + heroSlides.length) % heroSlides.length)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showSlide(activeIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showSlide(activeIndex + 1)
    }
  }

  function handleTouchStart(event) {
    const touch = event.changedTouches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function handleTouchEnd(event) {
    if (!touchStart.current) return

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStart.current.x
    const deltaY = touch.clientY - touchStart.current.y
    touchStart.current = null

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return
    showSlide(activeIndex + (deltaX < 0 ? 1 : -1))
  }

  return (
    <section
      className={`hero ${styles['hero']}`}
      aria-label="MARA — головне"
      aria-roledescription="карусель"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className={`hero-copy ${styles['hero-copy']}`}>
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>
          {titleLines.map((line, index) => (
            <span
              className={index === titleLines.length - 1 ? `hero-title__accent ${styles['hero-title__accent']}` : ''}
              key={line}
            >
              {line}
            </span>
          ))}
        </h1>
        <p>{slide.description}</p>
        <div className={`hero-actions ${styles['hero-actions']}`}>
          <ButtonLink to="/join">Знайти свою роль <span aria-hidden="true">↗</span></ButtonLink>
          <ButtonLink variant="secondary" to="/about">Про підрозділ <span aria-hidden="true">↗</span></ButtonLink>
        </div>
      </div>

      <div className={`hero-media ${styles['hero-media']}`}>
        <div
          className={`hero-media__visual ${styles['hero-media__visual']}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null }}
        >
          <img
            className={`hero-media__image ${styles['hero-media__image']}`}
            src={slide.image}
            alt={slide.imageAlt}
            key={slide.image}
            fetchPriority="high"
          />
          <div className={`hero-media__shade ${styles['hero-media__shade']}`} aria-hidden="true" />
        </div>
        <div className={`slider-controls ${styles['slider-controls']}`} role="group" aria-label="Керування слайдером">
          <span className={`slider-count ${styles['slider-count']}`} aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')}
            <span>/</span>
            {String(heroSlides.length).padStart(2, '0')}
          </span>
          <div className={`slider-dots ${styles['slider-dots']}`}>
            {heroSlides.map((item, index) => (
              <button
                className={`slider-dot ${styles['slider-dot']} ${index === activeIndex ? 'is-active' : ''}`}
                type="button"
                key={item.eyebrow}
                aria-label={`Перейти до слайду ${index + 1}`}
                aria-pressed={index === activeIndex}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
          <div className={`slider-arrows ${styles['slider-arrows']}`}>
            <button type="button" aria-label="Попередній слайд" onClick={() => showSlide(activeIndex - 1)}>←</button>
            <button type="button" aria-label="Наступний слайд" onClick={() => showSlide(activeIndex + 1)}>→</button>
          </div>
        </div>
      </div>
      <div className={`hero-media__caption ${styles['hero-media__caption']}`}>
        <span className={`hero-media__label ${styles['hero-media__label']}`}>{slide.imageLabel}</span>
        <span className={`hero-media__source ${styles['hero-media__source']}`}>{slide.imageSource}</span>
      </div>
    </section>
  )
}

export default Slider
