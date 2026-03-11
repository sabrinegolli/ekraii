import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>اقرئي</Link>
        <p className={styles.tagline}>Ekraii Book Club &nbsp;·&nbsp; Bizerte, Tunisia</p>

        <nav className={styles.links}>
          <Link to="/about">About</Link>
          <Link to="/sessions">Sessions</Link>
          <Link to="/books">Book Archive</Link>
          <Link to="/join">Join</Link>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        </nav>

        <div className={styles.divider} />

        <p className={styles.quote}>
          يعيش القارئ ألف حياة قبل أن يموت
          <span>A reader lives a thousand lives before they die.</span>
        </p>

        <p className={styles.copy}>© {new Date().getFullYear()} Ekraii. All rights reserved.</p>
      </div>
    </footer>
  )
}
