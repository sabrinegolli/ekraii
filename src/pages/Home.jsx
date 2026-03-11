import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { useLang } from '../LangContext'
import styles from './Home.module.css'

function Hero() {
  const { t } = useLang()
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(timer)
  }, [])

  const anim = (delay) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.9s ${delay}s, transform 0.9s ${delay}s`,
  })

  return (
    <section className={styles.hero}>
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.heroContent}>
        <h1 style={anim(0.2)} className={styles.heroTitle}>اقرئي</h1>
        <p style={anim(0.6)} className={styles.heroLocation}>{t.home.location}</p>
        <div style={anim(0.75)} className={styles.heroCta}>
          <Link to="/join" className={styles.btnPrimary}>{t.home.joinBtn}</Link>
          <Link to="/about" className={styles.btnGhost}>{t.home.ourStory}</Link>
        </div>
      </div>
     
    </section>
  )
}

function HowItWorks() {
  const { t } = useLang()
  return (
    <section className={styles.howSection}>
      <div className={styles.howBlob} />
      <div className="container">
        <Reveal>
          <span className="section-label" style={{ color: 'var(--pink-dark)' }}>{t.home.howLabel}</span>
          <h2 className="section-title" style={{ color: 'var(--green)' }}>{t.home.howTitle}</h2>
        </Reveal>
        <div className={styles.stepsGrid}>
          {t.home.steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.1}>
              <div className={styles.stepCard}>
                <span className={styles.stepNum}>{s.num}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepBody}>{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.4}>
          <div className={styles.howCta}>
            <Link to="/sessions" className={styles.btnLight}>{t.home.viewSessions}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function JoinCta() {
  const { t } = useLang()
  return (
    <section className={styles.joinCta}>
      <div className="container" style={{ textAlign: 'center' }}>
        <Reveal>
          <h2 className="section-title">{t.home.joinTitle}</h2>
          <p className={styles.bodyText} style={{ maxWidth: 460, margin: '1.2rem auto 0' }}>
            {t.home.joinBody}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/join" className={styles.btnPrimary}>{t.home.expressInterest}</Link>
            <Link to="/sessions" className={styles.btnGhost}>{t.home.seeSessions}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <JoinCta />
    </>
  )
}
