import { Link } from 'react-router-dom'
import styles from './Button.module.css'

function buttonClassName(variant, className) {
  return [
    'button',
    styles.button,
    variant === 'secondary' && 'secondary',
    variant === 'secondary' && styles.secondary,
    className,
  ].filter(Boolean).join(' ')
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }) {
  return <button className={buttonClassName(variant, className)} type={type} {...props} />
}

export function ButtonLink({ variant = 'primary', className = '', ...props }) {
  return <Link className={buttonClassName(variant, className)} {...props} />
}
