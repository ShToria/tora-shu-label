import { STEPS, STORY } from '../data/history'
import { routeHref } from '../hooks/useRoute'
import './DocPage.css'

export function HistoryPage() {
  return (
    <article className="doc" aria-labelledby="history-title">
      <h1 className="page-title" id="history-title">История</h1>
      <p className="doc__lead">
        {STORY.before}
        <span className="voice">{STORY.quote}</span>
        {STORY.after}
      </p>

      <section className="doc__section" aria-labelledby="history-order">
        <h2 id="history-order">Почему кнопки в таком порядке</h2>
        {/* Это действительно последовательность, поэтому нумерация */}
        <ol className="doc__steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>
                {s.quote && <span className="voice">{s.quote}</span>}
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <a className="doc__back" href={routeHref('printer')}>К принтеру</a>
    </article>
  )
}
