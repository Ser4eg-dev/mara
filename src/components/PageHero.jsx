import styles from './PageHero.module.css'
import Breadcrumbs from './Breadcrumbs.jsx'

function PageHero({ children, variant, className = '' }) {
  const variantClass = variant ? `page-hero--${variant}` : ''

  return (
    <section className={['page-hero', styles['page-hero'], 'container', variantClass, variantClass && styles[variantClass], className].filter(Boolean).join(' ')}>
      <Breadcrumbs />
      {children}
    </section>
  )
}

export default PageHero
