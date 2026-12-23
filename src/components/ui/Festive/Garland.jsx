import styles from './Festive.module.css'

const BULBS = Array.from({ length: 60 }, (_, index) => index)

// Guirnalda de luces colgada bajo la barra de navegación.
export function Garland() {
  return (
    <div className={styles.garland} aria-hidden="true">
      {BULBS.map((bulb) => (
        <svg key={bulb} className={styles.bulb} width="48" height="30" viewBox="0 0 48 30">
          <path className={styles.wire} d="M0 1Q24 17 48 1" />
          <path className={styles.cap} d="M21 8h6v4h-6z" />
          <ellipse className={styles.glass} cx="24" cy="18" rx="4.5" ry="6.5" />
        </svg>
      ))}
    </div>
  )
}

export function SantaHat() {
  return (
    <svg className={styles.hat} width="20" height="18" viewBox="0 0 20 18" aria-hidden="true">
      <path className={styles.hatCloth} d="M2 14C3 6 9 1 17 4l1 7-4-4c0 3 1 5 1 7Z" />
      <rect className={styles.hatFur} x="1" y="12.5" width="15" height="4.5" rx="2.25" />
      <circle className={styles.hatFur} cx="17.5" cy="11.5" r="2.5" />
    </svg>
  )
}
