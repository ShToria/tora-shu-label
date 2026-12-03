import {
  AI_MISTAKES,
  CHECKS,
  CONTEXT,
  DAYS,
  MY_PART,
  PROMPTS,
  ROLES,
  STAGES_NOTE,
  TOTAL,
  TOKENS,
  TOOLS,
} from '../data/workflow'
import './DocPage.css'

export function WorkflowPage() {
  return (
    <article className="doc" aria-labelledby="workflow-title">
      <h1 className="page-title" id="workflow-title">AI Workflow</h1>
      <p className="doc__lead">{ROLES}</p>

      <section className="doc__section" aria-labelledby="wf-tools">
        <h2 id="wf-tools">Инструменты</h2>
        <dl className="doc__rows">
          {TOOLS.map((t) => (
            <div key={t.name}>
              <dt>{t.name}</dt>
              <dd>{t.use}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="doc__section" aria-labelledby="wf-context">
        <h2 id="wf-context">Что передавала AI и как ставила задачи</h2>
        <ul className="doc__list">
          {CONTEXT.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="doc__section" aria-labelledby="wf-stages">
        <h2 id="wf-stages">Этапы и время</h2>
        <ol className="doc__days">
          {DAYS.map((d) => (
            <li key={d.date}>
              <p className="doc__day">
                {d.date}
                <span>{d.hours}</span>
              </p>
              <ul>
                {d.stages.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="doc__total">{TOTAL}</p>
        <p className="doc__note">{STAGES_NOTE}</p>
      </section>

      <section className="doc__section" aria-labelledby="wf-prompts">
        <h2 id="wf-prompts">Ключевые промпты</h2>
        <div className="doc__quotes">
          {PROMPTS.map((p) => (
            <blockquote key={p}>{p}</blockquote>
          ))}
        </div>
      </section>

      <section className="doc__section" aria-labelledby="wf-mistakes">
        <h2 id="wf-mistakes">Где AI ошибался и что я исправила</h2>
        <ul className="doc__pairs">
          {AI_MISTAKES.map((m) => (
            <li key={m.wrong}>
              <p className="doc__wrong">{m.wrong}</p>
              <p className="doc__fix">{m.fix}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="doc__section" aria-labelledby="wf-mine">
        <h2 id="wf-mine">Что сделала сама</h2>
        <ul className="doc__list">
          {MY_PART.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      <section className="doc__section" aria-labelledby="wf-checks">
        <h2 id="wf-checks">Как проверяла</h2>
        <ul className="doc__list">
          {CHECKS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="doc__section" aria-labelledby="wf-tokens">
        <h2 id="wf-tokens">Токены</h2>
        <p className="doc__text">{TOKENS}</p>
      </section>
    </article>
  )
}
