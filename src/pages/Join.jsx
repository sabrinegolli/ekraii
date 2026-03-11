import { useState } from 'react'
import Reveal from '../components/Reveal'
import { useLang } from '../LangContext'
import styles from './Join.module.css'

const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc_s11M6oweq3pDt4nLNJK881ra58fXHSwVLg3lLkY-7Vc54A/viewform?embedded=true'

export default function Join() {
  const { t } = useLang()
  const j = t.join

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.title}>{j.title}</h1>
            <p className={styles.subtitle}>{j.subtitle}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className={styles.pillsRow}>
              {j.pills.map(p => (
                <span key={p} className={styles.infoPill}>{p}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.twoCol}>

            <Reveal>
              <div className={styles.formCard}>
                <h2 className={styles.formTitle}>{j.formTitle}</h2>
                <p className={styles.formSubtitle}>{j.formSubtitle}</p>
                <div className={styles.iframeWrapper}>
                  <iframe
                    src={GOOGLE_FORM_URL}
                    width="100%"
                    height="700"
                    frameBorder="0"
                    marginHeight="0"
                    marginWidth="0"
                    title="Join Ekraii"
                  >
                    Loading…
                  </iframe>
                </div>
              </div>
            </Reveal>

            <div className={styles.faqCol}>
              <Reveal>
                <span className="section-label">{j.faqLabel}</span>
                <h2 className={styles.faqTitle}>{j.faqTitle}</h2>
              </Reveal>
              <div className={styles.faqs}>
                {j.faqs.map((f, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <FaqItem question={f.q} answer={f.a} />
                  </Reveal>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid var(--rose)', padding: '1.2rem 0' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', background: 'none', border: 'none',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', cursor: 'pointer', textAlign: 'left',
          gap: '1rem', padding: 0,
        }}
      >
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.05rem', fontWeight: 400, color: 'var(--green)', lineHeight: 1.4,
        }}>
          {question}
        </span>
        <span style={{
          fontSize: '1rem', color: 'var(--pink-mid)',
          transform: open ? 'rotate(45deg)' : 'rotate(0)',
          transition: 'transform 0.25s', flexShrink: 0, marginTop: '2px',
        }}>+</span>
      </button>
      {open && (
        <p style={{ marginTop: '0.8rem', fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--gray)' }}>
          {answer}
        </p>
      )}
    </div>
  )
}
