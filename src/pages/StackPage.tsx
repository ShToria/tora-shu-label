import { CodeShare } from '../components/CodeShare'
import { STACK } from '../data/stack'
import './DocPage.css'

export function StackPage() {
  return (
    <article className="doc" aria-labelledby="stack-title">
      <h1 className="page-title" id="stack-title">Стек</h1>
      <p className="doc__lead">
        Статичное приложение без сервера: всё, что нужно для работы, уже в браузере.
      </p>

      <section className="doc__section" aria-labelledby="stack-share">
        <h2 id="stack-share">Из чего состоит код</h2>
        <CodeShare />
      </section>

      <section className="doc__section" aria-labelledby="stack-layers">
        <h2 id="stack-layers">Что использовано и почему</h2>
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
      </section>
    </article>
  )
}
