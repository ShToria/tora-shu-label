import { useEffect, useRef } from 'react'
import type { AnimationEvent } from 'react'
import { WARNINGS } from '../data/warnings'
import type { ModeKey, Modes, PrintJob, Product } from '../types'
import { Receipt } from './Receipt'
import { RoundLabel } from './RoundLabel'
import './Printer.css'

interface Props {
  modes: Modes
  products: Product[]
  job: PrintJob | null
  onToggle: (key: ModeKey) => void
  onPrint: () => void
  /** Выключенные пункты, о которых предупреждаем перед печатью; null — предупреждения нет */
  warning: ModeKey[] | null
  onPrintAnyway: () => void
  onGoBack: () => void
}

/** Порядок как в реальной работе: данные → дизайн → автоматизация */
/** label — подпись под кнопкой: \u00AD — мягкий перенос, дефис появится только если слово не влезает */
const CONTROLS: { key: ModeKey; title: string; label: string; caption: string }[] = [
  { key: 'data', title: 'Данные', label: 'Данные', caption: 'порядок в карточке: название, категория, характеристики' },
  { key: 'design', title: 'Дизайн', label: 'Дизайн', caption: 'визуально понятно, приятно, хорошо читаемо и готово к печати' },
  { key: 'auto', title: 'Автоматизация', label: 'Автома\u00ADтизация', caption: 'поставка и тираж на печать считаются автоматически' },
]

function CheckIcon({ on }: { on: boolean }) {
  return (
    <svg className="printer__chip-icon" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" className={on ? 'is-on' : 'is-off'} />
      {on && <path d="M4.6 8.2 7 10.5l4.4-4.8" />}
    </svg>
  )
}

export function Printer({ modes, products, job, onToggle, onPrint, warning, onPrintAnyway, onGoBack }: Props) {
  const warningRef = useRef<HTMLDivElement>(null)
  const receiptRef = useRef<HTMLDivElement>(null)
  const hasWarning = warning !== null && warning.length > 0
  const jobComplete = job !== null && job.modes.data && job.modes.design && job.modes.auto

  // Когда лента вышла, один раз мягко показываем чек, если его не видно. За лентой страницу не тянем.
  const revealReceipt = (e: AnimationEvent<HTMLDivElement>) => {
    if (e.animationName !== 'tape-feed' || !jobComplete) return
    const el = receiptRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.bottom > window.innerHeight || r.top < 0) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  // Когда появляется предупреждение, переводим на него фокус, чтобы его услышал скринридер
  useEffect(() => {
    if (hasWarning) warningRef.current?.focus()
  }, [hasWarning])

  const total = products.reduce((sum, p) => sum + p.printRun, 0)

  return (
    <div className="printer">
      <div className="printer__device">
        <div className="printer__top">
          <div className="printer__screen">
            <div className="printer__display">
              <ul className="printer__chips" aria-label="Что включено">
                {CONTROLS.map((c) => (
                  <li key={c.key} className={modes[c.key] ? 'is-on' : undefined}>
                    <CheckIcon on={modes[c.key]} />
                    {c.title}
                    <span className="sr-only">{modes[c.key] ? ' — включено' : ' — выключено'}</span>
                  </li>
                ))}
              </ul>

              {warning && warning.length > 0 ? (
                <div
                  className="warn"
                  ref={warningRef}
                  tabIndex={-1}
                  role="alertdialog"
                  aria-labelledby="warn-title"
                  aria-describedby="warn-sub"
                >
                  <div className="warn__head">
                    <svg className="warn__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3 22 20H2z" />
                      <path d="M12 9.5v5M12 17.2v.3" />
                    </svg>
                    <div>
                      <p className="warn__title" id="warn-title">WARNING!</p>
                      <p className="warn__sub" id="warn-sub">
                        Рекомендую доработать:{' '}
                        {/* Если пунктов несколько, они переносятся на новую строку все вместе */}
                        <span className={warning.length > 1 ? 'warn__items' : undefined}>
                          {warning.map((k) => WARNINGS[k].title).join(', ')}
                        </span>
                      </p>
                    </div>
                  </div>
                  {/* Список прокручивается внутри экрана, шапка и кнопки остаются на месте */}
                  <div className="warn__scroll" tabIndex={0} aria-label="Что доработать">
                    <ul className="warn__list">
                      {warning.map((key) => (
                        <li key={key}>
                          <p className="warn__item-title">{WARNINGS[key].title}</p>
                          <p className="warn__line warn__line--no">
                            <b>Так не делай:</b> {WARNINGS[key].dont}
                          </p>
                          <p className="warn__line warn__line--yes">
                            <b>А вот так делай:</b> {WARNINGS[key].doThis}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="warn__actions">
                    <button type="button" className="warn__btn" onClick={onPrintAnyway}>
                      Всё равно печатать
                    </button>
                    <button type="button" className="warn__btn warn__btn--main" onClick={onGoBack}>
                      Вернусь доработать
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {modes.auto ? (
                    <ul className="printer__series">
                      {products.map((p) => (
                        <li key={p.id}>
                          <RoundLabel product={p} clean={modes.data} designed={modes.design} guides={modes.design} />
                          <span>{p.printRun} шт</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="printer__single">
                      <RoundLabel product={products[0]} clean={modes.data} designed={modes.design} guides={modes.design} />
                    </div>
                  )}
                  <p className="printer__note">
                    {modes.auto
                      ? `Тираж ${total} шт, расчёт за ~2 минуты`
                      : 'Тираж? Считают вручную, полдня'}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="printer__controls">
            {CONTROLS.map((c) => (
              <div className="printer__ctrl" key={c.key}>
                <button
                  type="button"
                  id={`btn-${c.key}`}
                  className="printer__btn"
                  aria-pressed={modes[c.key]}
                  aria-describedby={`cap-${c.key}`}
                  onClick={() => onToggle(c.key)}
                >
                  <span className="printer__led" aria-hidden="true" />
                  <span className="sr-only">{c.title}</span>
                </button>
                <p className="printer__caption">
                  <b aria-hidden="true">{c.label}</b>
                  <span id={`cap-${c.key}`}>{c.caption}</span>
                </p>
              </div>
            ))}
            <div className="printer__ctrl">
              <button
                type="button"
                className="printer__btn printer__btn--print"
                onClick={onPrint}
              >
                <span className="sr-only">Печать</span>
              </button>
              <p className="printer__caption" aria-hidden="true">
                <b>Печать</b>
              </p>
            </div>
          </div>
        </div>

        <div className="printer__base">
          <div className="printer__slot" aria-hidden="true" />
          {job && <div className="printer__tear" aria-hidden="true" />}
        </div>
      </div>

      {/* Лента выходит из щели поверх нижней части корпуса */}
      <div className="printer__output" aria-live="polite">
        {job && (
          <div className="printer__feed" key={job.id} onAnimationEnd={revealReceipt}>
            <div className="printer__paper">
              <span className="sr-only">Напечатано этикеток: {job.products.length}</span>
              {/* Чек печатается последним, поэтому на ленте он ближе всех к щели — сразу под принтером */}
              {jobComplete && <Receipt ref={receiptRef} />}
              {job.products.map((p) => (
                <RoundLabel key={p.id} product={p} clean={job.modes.data} designed={job.modes.design} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
