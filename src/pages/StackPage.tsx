import { STACK } from '../data/stack'
import './DocPage.css'

export function StackPage() {
  return (
    <article className="doc" aria-labelledby="stack-title">
      <h1 className="page-title" id="stack-title">Стек</h1>
      <p className="doc__lead">
        Статичное приложение без сервера: всё, что нужно для работы, уже в браузере.
      </p>

      <dl className="doc__stack">
        {STACK.map((s) => (
          <div key={s.layer}>
            <dt>{s.layer}</dt>
            <dd>
              <b>{s.what}</b>
              <span>{s.why}</span>
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
