import { useState } from 'react'
import Reveal from '../components/Reveal'
import styles from './Sessions.module.css'

const IN_PERSON = [
  { date: '27/07/2025', location: 'Floria Coffee Shop, Bizerte' },
  { date: '03/08/2025', location: 'Floria Coffee Shop, Bizerte' },
  { date: '14/08/2025', location: 'Floria Coffee Shop, Bizerte' },
  { date: '17/08/2025', location: 'Floria Coffee Shop, Bizerte' },
]

const ONLINE = [
  { date: '13/08/2025', platform: 'Google Meet' },
]

const EVENTS = [
  {
    date: '19/10/2025',
    name: 'Unies en Rose',
    partner: 'Y-Peer',
    description: 'A collaborative event with Y-Peer bringing women together around reading and solidarity.',
  },
]

const PHOTOS = [
  { src: '/session1.jpg', caption: 'Our gathering at Floria' },
  { src: '/session2.jpg', caption: 'Sisters in reading' },
  { src: '/session3.jpg', caption: 'A session at Floria' },
  { src: '/session4.jpg', caption: 'Online session — Google Meet' },
]

function PhotoSlider() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(i => (i === 0 ? PHOTOS.length - 1 : i - 1))
  const next = () => setCurrent(i => (i === PHOTOS.length - 1 ? 0 : i + 1))

  return (
    <div className={styles.slider}>
      <div className={styles.sliderTrack}>
        <img
          src={PHOTOS[current].src}
          alt={PHOTOS[current].caption}
          className={styles.sliderImg}
        />
        <div className={styles.sliderOverlay}>
          <p className={styles.sliderCaption}>{PHOTOS[current].caption}</p>
        </div>
      </div>

      <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prev}>&#8592;</button>
      <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={next}>&#8594;</button>

      <div className={styles.dots}>
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            className={i === current ? styles.dotActive : styles.dot}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Sessions() {
  return (
    <div className={styles.page}>

      {/* Header */}
      <section className={styles.hero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.title}>Sessions</h1>
            <p className={styles.subtitle}>
              Every session is a new story. Here's where we've been — and where we're going.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3 boxes */}
      <section className={styles.content}>
        <div className="container">
          <div className={styles.boxesGrid}>

            <Reveal>
              <div className={`${styles.box} ${styles.boxInPerson}`}>
                <div className={styles.boxHeader}>
                  <h2 className={styles.boxTitle}>In-Person Sessions</h2>
                  <p className={styles.boxSub}>Floria Coffee Shop, Bizerte</p>
                </div>
                <ul className={styles.dateList}>
                  {IN_PERSON.map(s => (
                    <li key={s.date} className={styles.dateItem}>
                      <span className={styles.dateDot} />
                      <span className={styles.dateText}>{s.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className={`${styles.box} ${styles.boxOnline}`}>
                <div className={styles.boxHeader}>
                  <h2 className={styles.boxTitle}>Online Session</h2>
                  <p className={styles.boxSub}>Google Meet</p>
                </div>
                <ul className={styles.dateList}>
                  {ONLINE.map(s => (
                    <li key={s.date} className={styles.dateItem}>
                      <span className={styles.dateDot} />
                      <span className={styles.dateText}>{s.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className={`${styles.box} ${styles.boxEvent}`}>
                <div className={styles.boxHeader}>
                  <h2 className={styles.boxTitle}>Events</h2>
                  <p className={styles.boxSub}>Collaborations & Special Gatherings</p>
                </div>
                <ul className={styles.eventList}>
                  {EVENTS.map(e => (
                    <li key={e.date} className={styles.eventItem}>
                      <div className={styles.eventDate}>{e.date}</div>
                      <div className={styles.eventName}>{e.name}</div>
                      <div className={styles.eventPartner}>with {e.partner}</div>
                      <div className={styles.eventDesc}>{e.description}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* Photo slider */}
      <section className={styles.photoSection}>
        <div className="container">
          <Reveal>
            <span className="section-label">Our Moments</span>
            <h2 className={styles.photoTitle}>From our sessions</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <PhotoSlider />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className={styles.mapSection}>
        <div className="container">
          <Reveal>
            <h2 className={styles.mapTitle}>Where we meet</h2>
            <p className={styles.mapSub}>Floria Coffee Shop — Women only, Bizerte</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className={styles.mapWrapper}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2277.369646480577!2d9.866451874234903!3d37.288858240004664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e31f442b14a279%3A0x8f4f5af806abcf88!2sFloria%20coffee%20shop%20-%20Women%20only!5e1!3m2!1sfr!2stn!4v1773180854484!5m2!1sfr!2stn"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Floria Coffee Shop"
              />
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  )
}
