import stats from '../data/codeStats.json'
import './CodeShare.css'

const PARTS = [
  { key: 'styles', label: 'Стили', note: 'CSS: принтер, лента и темы нарисованы стилями' },
  { key: 'components', label: 'Компоненты', note: 'React: разметка и поведение' },
  { key: 'content', label: 'Тексты и данные', note: 'товары, варнинги, страницы' },
  { key: 'logic', label: 'Логика', note: 'типы, роутер, тема' },
] as const

const fmt = (n: number) => n.toLocaleString('ru-RU')

/** Из чего состоит код: плитки, ширина которых пропорциональна доле строк */
export function CodeShare() {
  const { total, lines } = stats
  const pct = (n: number) => Math.round((n / total) * 100)

  return (
    <figure className="share">
      <div className="share__tiles">
        {PARTS.map((p) => (
          <div key={p.key} className={`share__tile share__tile--${p.key}`} style={{ flexGrow: lines[p.key] }}>
            <b className="share__pct">
              {pct(lines[p.key])}
              <small>%</small>
            </b>
            <span className="share__label">{p.label}</span>
          </div>
        ))}
        <div className="share__tile share__tile--total">
          <b className="share__pct">{fmt(total)}</b>
          <span className="share__label">строк всего</span>
        </div>
      </div>

      <figcaption className="share__legend">
        {PARTS.map((p) => (
          <p key={p.key}>
            <b>{p.label}</b> — {fmt(lines[p.key])} строк. {p.note}
          </p>
        ))}
        <p className="share__how">Непустые строки в папке src. Скрипт пересчитывает их перед каждой сборкой.</p>
      </figcaption>
    </figure>
  )
}
