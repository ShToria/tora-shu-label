import { useId } from 'react'
import { CATEGORY_LABEL } from '../data/products'
import type { Product } from '../types'
import './RoundLabel.css'

interface Props {
  product: Product
  /** Данные приведены в порядок */
  clean: boolean
  /** Дизайн «стало» вместо «было» */
  designed: boolean
  /** Показать служебную разметку для печати (только на экране превью) */
  guides?: boolean
}

interface LabelText {
  name: string
  specs: string
  sku: string
  color: string
  category: string | null
}

function getText(product: Product, clean: boolean): LabelText {
  if (!clean) {
    return { ...product.messy, color: 'var(--label-muted)', category: null }
  }
  const c = product.clean
  return {
    name: c.name,
    specs: `${c.weight} • ${c.temp} • ${c.time}`,
    sku: `арт. ${c.sku}`,
    color: `var(--cat-${c.category})`,
    category: CATEGORY_LABEL[c.category],
  }
}

/** Делит строку на строки не длиннее max символов, максимум 3 строки */
function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, 3)
}

export function RoundLabel({ product, clean, designed, guides = false }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const t = getText(product, clean)
  const label = `Этикетка: ${t.name}`

  if (!designed) {
    const lines = wrap(t.name.toUpperCase(), 14)
    const top = 84 - (lines.length - 1) * 7
    return (
      <svg className="round-label" viewBox="0 0 200 200" role="img" aria-label={label}>
        <defs>
          <path id={`${uid}-ring`} d="M 100 13 A 87 87 0 1 1 99.9 13" />
        </defs>
        <circle cx="100" cy="100" r="98" className="rlb-bg" />
        <circle cx="100" cy="100" r="79" className="rlb-line" />
        <text className="rlb-ring">
          <textPath href={`#${uid}-ring`}>
            ИЗГОТОВЛЕНО ИЗ ОТБОРНОГО СЫРЬЯ ! ЛУЧШИЙ ВКУС В ГОРОДЕ ! НОВИНКА ! ХИТ ПРОДАЖ ! {t.specs.toUpperCase()} !
          </textPath>
        </text>
        {t.category && (
          <g>
            <rect x="76" y="34" width="48" height="13" style={{ fill: t.color }} />
            <text x="100" y="43.5" className="rlb-tag">{t.category.toUpperCase()}</text>
          </g>
        )}
        {lines.map((l, i) => (
          <text key={i} x="100" y={top + i * 14} className="rlb-name">{l}</text>
        ))}
        <text x="100" y="130" className="rlb-brand">List tea</text>
        <text x="100" y="147" className="rlb-specs">{t.specs} · {t.sku}</text>
      </svg>
    )
  }

  const nameSize = t.name.length > 18 ? 9 : t.name.length > 12 ? 11 : 14
  return (
    <svg className="round-label" viewBox="0 0 200 200" role="img" aria-label={label}>
      <defs>
        <path id={`${uid}-top`} d="M 31.1 67.9 A 76 76 0 0 1 168.9 67.9" />
        <path id={`${uid}-bottom`} d="M 25.7 134.7 A 82 82 0 0 0 174.3 134.7" />
      </defs>
      <circle cx="100" cy="100" r="98" className="rl-paper" />
      <circle cx="100" cy="100" r="95" className="rl-edge" style={{ stroke: t.color }} />
      <circle cx="100" cy="100" r="64" className="rl-inner" />
      {t.category && (
        <g>
          <path d="M 24.8 127.4 A 80 80 0 0 1 24.8 72.6" className="rl-band" style={{ stroke: t.color }} />
          <text x="20" y="100" transform="rotate(-90 20 100)" className="rl-band-text">
            {t.category.toUpperCase()}
          </text>
        </g>
      )}
      <text className="rl-name" style={{ fontSize: nameSize }}>
        <textPath href={`#${uid}-top`} startOffset="50%">{t.name.toUpperCase()}</textPath>
      </text>
      <text className="rl-specs">
        <textPath href={`#${uid}-bottom`} startOffset="50%">{t.specs}</textPath>
      </text>
      <text x="100" y="104" className="rl-mark">Лист</text>
      <text x="100" y="122" className="rl-sub">чай и кофе · {t.sku}</text>
      {guides && <circle cx="100" cy="100" r="90" className="rl-guide" />}
    </svg>
  )
}
