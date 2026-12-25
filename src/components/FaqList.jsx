import { useId } from 'react'
import styles from './FaqList.module.css'
import { faqItems } from '../data/content.js'

function FaqList({ limit }) {
  const items = limit ? faqItems.slice(0, limit) : faqItems
  const accordionName = useId()

  return (
    <div className={`faq-list ${styles['faq-list']}`}>
      {items.map(({ question, answer }, index) => (
        <details className={`faq-item ${styles['faq-item']}`} key={question} name={accordionName} open={index === 0}>
          <summary>
            <span>{question}</span>
            <span className={`faq-item__icon ${styles['faq-item__icon']}`} aria-hidden="true">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}

export default FaqList
