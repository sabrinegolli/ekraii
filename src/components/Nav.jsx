import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useLang } from '../LangContext'
import styles from './Nav.module.css'

export default function Nav() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/about',    label: t.nav.about },
    { to: '/sessions', label: t.nav.sessions },
    { to: '/books',    label: t.nav.books },
  ]

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo}>اقرئي</Link>

      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              className={({ isActive }) => isActive ? styles.activeLink : styles.link}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className={styles.rightSide}>
        {/* Language switcher */}
        <div className={styles.langSwitcher}>
          {['en', 'fr', 'ar'].map(l => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={lang === l ? styles.langActive : styles.langBtn}
            >
              {l === 'en' ? 'EN' : l === 'fr' ? 'FR' : 'ع'}
            </button>
          ))}
        </div>
        <Link to="/join" className={styles.joinBtn}>{t.nav.join}</Link>
      </div>

      {/* Mobile hamburger */}
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
      </button>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            className={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <Link to="/join" className={styles.mobileJoin} onClick={() => setMenuOpen(false)}>
          {t.nav.join}
        </Link>
        <div className={styles.mobileLang}>
          {['en', 'fr', 'ar'].map(l => (
            <button
              key={l}
              onClick={() => { setLang(l); setMenuOpen(false) }}
              className={lang === l ? styles.langActive : styles.langBtn}
            >
              {l === 'en' ? 'EN' : l === 'fr' ? 'FR' : 'ع'}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
