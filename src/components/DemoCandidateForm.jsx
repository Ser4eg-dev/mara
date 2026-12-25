import { useState } from 'react'
import { Button } from './Button.jsx'
import styles from './DemoCandidateForm.module.css'
import { roles } from '../data/content.js'

function DemoCandidateForm({ compact = false }) {
  const [formStatus, setFormStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) {
      setFormStatus('Перевір обов’язкові поля та виправ позначені помилки.')
      return
    }

    setFormStatus('Це демо-форма: дані не надіслано й не збережено.')
  }

  return (
    <div className={`candidate-form ${styles['candidate-form']}${compact ? ` candidate-form--compact ${styles['candidate-form--compact']}` : ''}`} id={compact ? undefined : 'candidate-form'}>
      <div className={`candidate-form__heading ${styles['candidate-form__heading']}`}>
        <div>
          <div className="eyebrow">ПЕРШИЙ КОНТАКТ</div>
          <h3>Почнімо зі знайомства</h3>
        </div>
        <span className={`candidate-form__duration ${styles['candidate-form__duration']}`}>~ 2 ХВ</span>
      </div>
      <p className={`candidate-form__intro ${styles['candidate-form__intro']}`}>{compact ? 'Перевір, які поля будуть потрібні. Дані не надсилаються та не зберігаються.' : 'Заповни демо-анкету, щоб перевірити обов’язкові поля. Дані не надсилаються та не зберігаються.'}</p>
      <form noValidate onChange={() => setFormStatus('')} onSubmit={handleSubmit}>
        <fieldset>
          <div className={`form-grid ${styles['form-grid']}`}>
            <label>Ім’я *<input autoComplete="name" maxLength="80" minLength="2" name="name" placeholder="Як до тебе звертатися?" required /></label>
            <label>Телефон *<input autoComplete="tel" minLength="7" name="phone" placeholder="+380 __ ___ __ __" required type="tel" /></label>
            {!compact && (
              <>
                <label>Електронна пошта<input autoComplete="email" name="email" placeholder="name@example.com" type="email" /></label>
                <label>
                  Бажаний напрям *
                  <select defaultValue="" name="role" required>
                    <option value="" disabled>Обери роль</option>
                    {roles.map(({ title }) => <option key={title} value={title}>{title}</option>)}
                    <option value="undecided">Ще визначаюся</option>
                  </select>
                </label>
                <label>
                  Твій поточний статус *
                  <select defaultValue="" name="status" required>
                    <option value="" disabled>Обери статус</option>
                    <option value="civilian">Цивільна людина</option>
                    <option value="service-member">Військовослужбовець / військовослужбовиця</option>
                  </select>
                </label>
                <label className={`form-grid__wide ${styles['form-grid__wide']}`}>
                  Досвід і навички
                  <textarea maxLength="500" name="experience" placeholder="Розкажи про фах і мотивацію. Без службової та чутливої інформації." rows="3" />
                </label>
              </>
            )}
          </div>
          {!compact && (
            <>
              <button className={`file-placeholder ${styles['file-placeholder']}`} disabled type="button">＋ ДОДАТИ РЕЗЮМЕ <span>ФУНКЦІЯ НЕДОСТУПНА У ДЕМО</span></button>
              <label className={`consent ${styles['consent']}`}><input required type="checkbox" /> Підтверджую: це демо-форма, дані не надсилаються та не зберігаються.</label>
            </>
          )}
          <Button type="submit">Перевірити форму <span aria-hidden="true">↗</span></Button>
          {formStatus && <p className={`candidate-form__status ${styles['candidate-form__status']}`} role="status">{formStatus}</p>}
        </fieldset>
      </form>
      <p className={`candidate-form__notice ${styles['candidate-form__notice']}`}>ДЕМО-ФОРМА / ДАНІ НЕ НАДСИЛАЮТЬСЯ. Не вказуй службову або чутливу інформацію.</p>
    </div>
  )
}

export default DemoCandidateForm
