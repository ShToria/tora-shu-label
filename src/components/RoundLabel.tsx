import type { Product } from '../types'
import './RoundLabel.css'

/*
  Этикетки нарисованы Викторией в векторе (SVG, текст в кривых) — чёткие на любом размере.
  По четыре варианта на каждый товар:
  01 — без данных и без дизайна, 02 — данные в порядке, дизайна нет,
  03 — дизайн есть, данные нет, 04 — и данные, и дизайн.
*/
const FILES = import.meta.glob<string>('../assets/labels/*.svg', { eager: true, query: '?url', import: 'default' })

// Все 16 этикеток подгружаются и отрисовываются заранее, когда браузер свободен:
// при переключении опций новая этикетка появляется сразу, без пустого места.
// Ссылки на картинки храним, чтобы браузер держал их в памяти и не запрашивал сервер снова
const preloaded: HTMLImageElement[] = []
if (typeof window !== 'undefined') {
  const preload = () =>
    Object.values(FILES).forEach((url) => {
      const img = new Image()
      img.src = url
      img.decode().catch(() => {})
      preloaded.push(img)
    })
  if ('requestIdleCallback' in window) requestIdleCallback(preload)
  else setTimeout(preload, 1500)
}

function labelUrl(id: string, clean: boolean, designed: boolean) {
  const n = designed ? (clean ? '04' : '03') : clean ? '02' : '01'
  return FILES[`../assets/labels/${id}-${n}.svg`]
}

interface Props {
  product: Product
  /** Данные приведены в порядок */
  clean: boolean
  /** Дизайн «стало» вместо «было» */
  designed: boolean
}

export function RoundLabel({ product, clean, designed }: Props) {
  const name = clean ? product.clean.name : product.messy.name
  const alt = `Этикетка ${designed ? 'с дизайном' : 'без дизайна'}${clean ? '' : ', данные не приведены в порядок'}: ${name}`

  return (
    <img
      className="round-label"
      src={labelUrl(product.id, clean, designed)}
      alt={alt}
      width={240}
      height={240}
      draggable={false}
      decoding="async"
      onContextMenu={(e) => e.preventDefault()}
    />
  )
}
