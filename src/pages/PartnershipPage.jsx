import styles from './PartnershipPage.module.css'
import PageHero from '../components/PageHero.jsx'
import { ButtonLink } from '../components/Button.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import PartnershipCard from '../components/PartnershipCard.jsx'
import PhotoPanel from '../components/PhotoPanel.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { partnerships } from '../data/content.js'
import volunteers from '../assets/design/volunteers.jpg'

function PartnershipPage() {
  return (
    <>
      <PageHero variant="compact">
        <div className="eyebrow">СПІЛЬНА СПРАВА</div>
        <h1>Сильніші <span className="title-accent">у взаємодії.</span></h1>
        <p>Спільна справа потребує різних компетенцій. Відкриті до змістовного діалогу та відповідальної співпраці.</p>
      </PageHero>
      <section className="section section-dark">
        <div className={`container partnership-page ${styles['partnership-page']}`}>
          <div className={`partnership-grid partnership-grid--page ${styles['partnership-grid--page']}`}>
            {partnerships.map((partnership, index) => (
              <PartnershipCard key={partnership.title} {...partnership} index={index} />
            ))}
          </div>
          <PhotoPanel src={volunteers} alt="Ілюстративне фото команди у розмові" label="ПАРТНЕРСТВО / ІЛЮСТРАТИВНИЙ КАДР" className={`partnership-page__photo ${styles['partnership-page__photo']}`} />
          <div className={`partnership-page__text ${styles['partnership-page__text']}`}>
            <SectionHeading eyebrow="ВІДПОВІДАЛЬНА СПІВПРАЦЯ" title="Починаємо з розмови." />
            <p>Спершу визначаємо спільну потребу, очікування та безпечний формат взаємодії. Не надсилай службову чи чутливу інформацію неперевіреним адресатам.</p>
            <DemoNotice>Контакти для партнерства в макеті не вказані. Використовуй лише офіційні підтверджені канали 66-ї ОМБр.</DemoNotice>
            <ButtonLink variant="secondary" to="/contact">Переглянути контакти <span aria-hidden="true">↗</span></ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default PartnershipPage
