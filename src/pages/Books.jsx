import { useState } from 'react'
import Reveal from '../components/Reveal'
import { useLang } from '../LangContext'
import styles from './Books.module.css'

// ─────────────────────────────────────────────
// TO ADD A NEW BOOK: copy one block and fill in.
// ─────────────────────────────────────────────
const BOOKS = [
  // Session 1 — March 8, 2025
  { id: 1,  title: 'Lolita',                          author: 'Vladimir Nabokov',       genre: 'Fiction',       lang: 'English', session: 1, date: '08/03/2025', notes: '' },
  { id: 2,  title: "Ayham, Périple d'un Réfugié",     author: 'Oualid Hamdi',           genre: 'Novel',         lang: 'French',  session: 1, date: '08/03/2025', notes: '' },
  { id: 3,  title: 'Le Parfum',                       author: 'Patrick Süskind',        genre: 'Fiction',       lang: 'French',  session: 1, date: '08/03/2025', notes: '' },
  { id: 4,  title: 'طوق الحمامة',                     author: 'ابن حزم',                genre: 'Classic',       lang: 'Arabic',  session: 1, date: '08/03/2025', notes: '' },

  // Session 2 — July 27, 2025
  { id: 5,  title: 'The 5 Love Languages',            author: 'Gary Chapman',           genre: 'Self-Help',     lang: 'English', session: 2, date: '27/07/2025', notes: '' },
  { id: 6,  title: "I Am Malala",                     author: 'Malala Yousafzai',       genre: 'Memoir',        lang: 'English', session: 2, date: '27/07/2025', notes: '' },
  { id: 7,  title: 'The Island of Missing Trees',     author: 'Elif Shafak',            genre: 'Fiction',       lang: 'English', session: 2, date: '27/07/2025', notes: '' },
  { id: 8,  title: 'Awaken the Giant Within',         author: 'Anthony Robbins',        genre: 'Self-Help',     lang: 'English', session: 2, date: '27/07/2025', notes: '' },
  { id: 9,  title: 'رجال في الشمس',                   author: 'غسان كنفاني',            genre: 'Fiction',       lang: 'Arabic',  session: 2, date: '27/07/2025', notes: '' },
  { id: 10, title: 'أرني أنظر إليك',                  author: 'خولة حمدي',              genre: 'Novel',         lang: 'Arabic',  session: 2, date: '27/07/2025', notes: '' },

  // Session 3 — August 13–14, 2025
  { id: 11, title: 'Men Are from Mars, Women Are from Venus', author: 'John Gray',      genre: 'Self-Help',     lang: 'English', session: 3, date: '14/08/2025', notes: '' },
  { id: 12, title: 'الهشاشة النفسية',                 author: 'إسماعيل عرفة',           genre: 'Self-Help',     lang: 'Arabic',  session: 3, date: '14/08/2025', notes: '' },
  { id: 13, title: 'Surrounded by Idiots',            author: 'Thomas Erikson',         genre: 'Self-Help',     lang: 'English', session: 3, date: '13/08/2025', notes: '' },
  { id: 14, title: 'السلطان الحائر',                  author: 'توفيق الحكيم',           genre: 'Classic',       lang: 'Arabic',  session: 3, date: '13/08/2025', notes: '' },

  // Session 4 — August 17, 2025
  { id: 15, title: 'النقاب الأزرق',                   author: 'عبد الحميد جودة السحار', genre: 'Fiction',       lang: 'Arabic',  session: 4, date: '17/08/2025', notes: '' },
  { id: 16, title: 'After Dark',                      author: 'Haruki Murakami',        genre: 'Fiction',       lang: 'English', session: 4, date: '17/08/2025', notes: '' },
  { id: 17, title: 'A.B.C. contre Poirot',            author: 'Agatha Christie',        genre: 'Mystery',       lang: 'French',  session: 4, date: '17/08/2025', notes: '' },
]

const ALL_GENRES = ['All', ...new Set(BOOKS.map(b => b.genre))]
const ALL_LANGS  = ['All', 'Arabic', 'English', 'French']

export default function Books() {
  const { t } = useLang()
  const b = t.books
  const [genre, setGenre] = useState('All')
  const [lang, setLang]   = useState('All')
  const [search, setSearch] = useState('')

  const filtered = BOOKS.filter(book => {
    const matchGenre  = genre === 'All' || book.genre === genre
    const matchLang   = lang  === 'All' || book.lang  === lang
    const matchSearch = !search ||
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    return matchGenre && matchLang && matchSearch
  })

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.title}>{b.title}</h1>
            <p className={styles.subtitle}>{b.subtitle}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className={styles.stats}>
              <div className={styles.stat}><span>{BOOKS.length}</span><p>{b.booksLabel}</p></div>
              <div className={styles.stat}><span>{Math.max(...BOOKS.map(x => x.session))}</span><p>{b.sessionsLabel}</p></div>
              <div className={styles.stat}><span>3</span><p>{b.languagesLabel}</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <Reveal>
            <div className={styles.filters}>
              <input
                type="text"
                placeholder={b.searchPlaceholder}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              <div className={styles.filterRow}>
                <div className={styles.filterGroup}>
                  <span className={styles.filterLabel}>{b.genreLabel}</span>
                  <div className={styles.pills}>
                    {ALL_GENRES.map(g => (
                      <button key={g} onClick={() => setGenre(g)} className={genre === g ? styles.pillActive : styles.pill}>
                        {g === 'All' ? b.all : g}
                      </button>
                    ))}
                  </div>
                </div>
                <div className={styles.filterGroup}>
                  <span className={styles.filterLabel}>{b.langLabel}</span>
                  <div className={styles.pills}>
                    {ALL_LANGS.map(l => (
                      <button key={l} onClick={() => setLang(l)} className={lang === l ? styles.pillActive : styles.pill}>
                        {l === 'All' ? b.all : l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{b.sessionCol}</th>
                    <th>{b.titleCol}</th>
                    <th>{b.authorCol}</th>
                    <th>{b.genreCol}</th>
                    <th>{b.langCol}</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(book => (
                    <tr key={book.id}>
                      <td className={styles.sessionCell}>#{book.session}</td>
                      <td className={styles.titleCell}>{book.title}</td>
                      <td>{book.author}</td>
                      <td><span className={styles.genreTag}>{book.genre}</span></td>
                      <td><span className={styles.langTag}>{book.lang}</span></td>
                      <td className={styles.dateCell}>{book.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className={styles.empty}><p>{b.noResults}</p></div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
