import { useEffect, useRef } from 'react'
import { WARNINGS, WARNING_OUTRO } from '../data/warnings'
import type { ModeKey, Modes, PrintJob, Product } from '../types'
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
const CONTROLS: { key: ModeKey; title: string; caption: string }[] = [
  { key: 'data', title: 'Данные', caption: 'порядок в карточке: название, категория, характеристики' },
  { key: 'design', title: 'Дизайн', caption: 'читаемо и готово к печати' },
  { key: 'auto', title: 'Автоматизация', caption: 'серия и тираж считаются автоматически по актуальным продажам и заданным формулам' },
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
  const hasWarning = warning !== null && warning.length > 0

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
                        Рекомендую доработать: {warning.map((k) => WARNINGS[k].title).join(', ')}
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
                    <p className="warn__outro">{WARNING_OUTRO}</p>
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
                  <b aria-hidden="true">{c.title}</b>
                  <span id={`cap-${c.key}`}>{c.caption}</span>
                </p>
              </div>
            ))}
            <div className="printer__ctrl">
              <button
                type="button"
                className="printer__btn printer__btn--print"
                aria-describedby="cap-print"
                onClick={onPrint}
              >
                <span className="sr-only">Печать</span>
              </button>
              <p className="printer__caption">
                <b aria-hidden="true">Печать</b>
                <span id="cap-print">напечатать то, что получилось</span>
              </p>
            </div>
          </div>
        </div>

        <div className="printer__base">
          <div className="printer__slot" aria-hidden="true" />
        </div>
      </div>

      {/* Лента выходит из щели поверх нижней части корпуса */}
      <div className="printer__output" aria-live="polite">
        {job && (
          <div className="printer__feed" key={job.id}>
            <div className="printer__paper">
              <span className="sr-only">Напечатано этикеток: {job.products.length}</span>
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
