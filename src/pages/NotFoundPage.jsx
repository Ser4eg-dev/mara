import PageHero from '../components/PageHero.jsx'
import { ButtonLink } from '../components/Button.jsx'

function NotFoundPage() {
  return (
    <PageHero className="not-found">
      <div className="eyebrow">Помилка 404</div>
      <h1>Цієї сторінки<br /><span className="title-accent">не знайдено.</span></h1>
      <p>Можливо, посилання застаріло або сторінку переміщено.</p>
      <ButtonLink to="/">Повернутися на головну <span aria-hidden="true">↗</span></ButtonLink>
    </PageHero>
  )
}

export default NotFoundPage
