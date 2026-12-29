import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from './Button.jsx'
import styles from './JoinContactForm.module.css'

function JoinContactForm() {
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
    <form className={styles.form} noValidate onChange={() => setFormStatus('')} onSubmit={handleSubmit}>
      <div className={styles.heading}>
        <span className="eyebrow">ПЕРШИЙ КОНТАКТ</span>
        <h3>Заповни анкету</h3>
      </div>
      <div className={styles.grid}>
        <label>Прізвище *<input autoComplete="family-name" minLength="2" name="surname" placeholder="Прізвище" required /></label>
        <label>Номер телефону *<input autoComplete="tel" minLength="7" name="phone" placeholder="+38 (__) ___ __ __" required type="tel" /></label>
        <label>Ім’я *<input autoComplete="given-name" minLength="2" name="name" placeholder="Ім’я" required /></label>
        <label>Нік в Telegram<input name="telegram" placeholder="@nickname" /></label>
        <label>По батькові<input autoComplete="additional-name" name="patronymic" placeholder="По батькові" /></label>
        <fieldset className={styles.status}>
          <legend>Який твій статус на даний момент? *</legend>
          <label><input name="status" required type="radio" value="civilian" /> Цивільний</label>
          <label><input name="status" required type="radio" value="military" /> Військовий</label>
          <label><input name="status" required type="radio" value="reserve" /> СЗЧ</label>
        </fieldset>
      </div>
      <label className={styles.consent}>
        <input required type="checkbox" />
        <span>Погоджуюся з <Link to="/privacy">політикою конфіденційності</Link> та підтверджую, що це демо-форма.</span>
      </label>
      <Button type="submit">Подати заявку <span aria-hidden="true">↗</span></Button>
      {formStatus && <p className={styles.statusMessage} role="status">{formStatus}</p>}
    </form>
  )
}

export default JoinContactForm
