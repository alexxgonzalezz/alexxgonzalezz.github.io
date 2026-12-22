import { useLanguage } from '../../../hooks/useLanguage.js'
import { Icon } from '../Icon/Icon.jsx'
import styles from './Button.module.css'

// Botón o enlace con tres niveles visuales: primary, secondary y text.
// Con `href` se renderiza como <a>; `external` abre en pestaña nueva.
export function Button({
  variant = 'primary',
  href,
  external = false,
  icon,
  className = '',
  children,
  ...rest
}) {
  const { t } = useLanguage()
  const classes = `${styles.button} ${styles[variant]} ${className}`

  const content = (
    <>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {external && (
        <>
          <Icon name="external" size={14} />
          <span className="visually-hidden">{t.externalHint}</span>
        </>
      )}
    </>
  )

  if (href) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...externalProps} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
