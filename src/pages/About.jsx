import Reveal from '../components/Reveal'
import { useLang } from '../LangContext'
import styles from './About.module.css'

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBlob} />
        <div className="container">
          <Reveal>
            <h1 className={styles.title}>{a.title}</h1>
            <p className={styles.subtitle}>{a.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.twoCol}>
            <Reveal>
              <div className={styles.arabicBlock}>
                <div className={styles.bigArabic}>اقرئي</div>
                <p className={styles.arabicSub}>Ekraii</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div>
                <span className="section-label">{a.nameLabel}</span>
                <h2 className={styles.h2}>{a.nameTitle}</h2>
                <p className={styles.body}>{a.nameBody}</p>
                <div className={styles.arabicQuote}>
                  <p>{a.arabicQuote}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className="container">
          <div className={styles.storyCard}>
            <Reveal>
              <span className="section-label" style={{ color: 'var(--pink)' }}>{a.storyLabel}</span>
              <h2 className={styles.h2light}>{a.storyTitle}</h2>
              <p className={styles.storyBody}>{a.storyP1}</p>
              <p className={styles.storyBody} style={{ marginTop: '1.2rem' }}>{a.storyP2}</p>
              <p className={styles.storyBody} style={{ marginTop: '1.2rem' }}>{a.storyP3}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ paddingBottom: '6rem' }}>
        <div className="container">
          <div className={styles.valuesGrid}>
            {a.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className={styles.valueCard}>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueBody}>{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
