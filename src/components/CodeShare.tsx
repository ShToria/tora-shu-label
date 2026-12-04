import stats from '../data/codeStats.json'
import './CodeShare.css'

const PARTS = [
  { key: 'styles', label: 'Стили', sub: 'CSS, токены, темы', note: 'принтер, лента и темы нарисованы кодом, без картинок' },
  { key: 'components', label: 'Компоненты', sub: 'React + TypeScript', note: 'разметка и поведение: кнопки, варнинг, печать' },
  { key: 'content', label: 'Тексты и данные', sub: 'лавка, варнинг, чек', note: 'товары, предупреждения, страницы' },
  { key: 'logic', label: 'Логика', sub: 'типы, страницы, звук', note: 'типы, адреса страниц, тема и звуки принтера' },
] as const

const fmt = (n: number) => n.toLocaleString('ru-RU')

/** Из чего состоит код: плитки с долями строк, расшифровка и пометка, откуда цифры */
export function CodeShare() {
  const { total, lines } = stats
  const pct = (n: number) => Math.round((n / total) * 100)

  return (
    <figure className="share">
      <div className="share__tiles">
        {PARTS.map((p) => (
          <div key={p.key} className={`share__tile share__tile--${p.key}`}>
            <span className="share__label">
              {p.label}
              <small>{p.sub}</small>
            </span>
            <b className="share__pct">
              {pct(lines[p.key])}
              <small>%</small>
            </b>
          </div>
        ))}
        <div className="share__tile share__tile--total">
          <span className="share__label">строк кода всего</span>
          <b className="share__pct">{fmt(total)}</b>
        </div>
      </div>

      <figcaption className="share__side">
        <dl className="share__legend">
          {PARTS.map((p) => (
            <div key={p.key}>
              <dt>
                <i className={`share__dot share__dot--${p.key}`} aria-hidden="true" />
                {p.label}
                <span>{fmt(lines[p.key])} строк</span>
              </dt>
              <dd>{p.note}</dd>
            </div>
          ))}
        </dl>

        <p className="share__live">
          <b>Цифры живые</b>
          Их не вписывали руками: скрипт <code>scripts/code-stats.mjs</code> пересчитывает непустые строки в{' '}
          <code>src</code> перед каждой сборкой сайта. Поменялся код — поменялся и граф.
        </p>
      </figcaption>
    </figure>
  )
}
