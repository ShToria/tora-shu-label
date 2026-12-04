import { useId, useState, type ReactNode } from 'react'
import './Accordion.css'

interface Item {
  title: string
  body: ReactNode
  /** Номер показываем только там, где у пунктов есть порядок */
  num?: string
}

/** Раскрывающиеся пункты: заголовок — кнопка, текст открывается под ним */
export function Accordion({ items }: { items: Item[] }) {
  const uid = useId()
  const [open, setOpen] = useState<Set<number>>(new Set())

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <div className="acc">
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const panelId = `${uid}-panel-${i}`
        return (
          <div className={`acc__item${isOpen ? ' is-open' : ''}${item.num ? ' acc__item--num' : ''}`} key={item.title}>
            <button
              type="button"
              className="acc__head"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(i)}
            >
              {item.num && <span className="acc__num">{item.num}</span>}
              <span className="acc__title">{item.title}</span>
              <span className="acc__sign" aria-hidden="true" />
            </button>
            <div className="acc__panel" id={panelId} hidden={!isOpen}>
              {item.body}
            </div>
          </div>
        )
      })}
    </div>
  )
}
