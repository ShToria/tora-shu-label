import { forwardRef } from 'react'
import { RECEIPT } from '../data/receipt'
import './Receipt.css'

/** Чек на ленте. Штрихкод — заглушка, Виктория пришлёт свой рисунок */
export const Receipt = forwardRef<HTMLDivElement>(function Receipt(_, ref) {
  return (
    <div className="receipt" ref={ref}>
      <p className="receipt__title">{RECEIPT.title}</p>
      <hr />
      <ul className="receipt__lines">
        {RECEIPT.lines.map((l) => (
          <li key={l}>
            <span>{l}</span>
            <span aria-label="готово">✓</span>
          </li>
        ))}
      </ul>
      <hr />
      <p className="receipt__total">{RECEIPT.total}</p>
      <p className="receipt__note">{RECEIPT.note}</p>
      <p className="receipt__author">{RECEIPT.author}</p>
      <p className="receipt__contact">
        Telegram:{' '}
        <a href={RECEIPT.telegramUrl} target="_blank" rel="noreferrer">
          {RECEIPT.telegram}
        </a>
      </p>
      <div className="receipt__barcode" aria-hidden="true" />
    </div>
  )
})
