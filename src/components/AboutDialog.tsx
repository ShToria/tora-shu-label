import { useEffect, useRef } from 'react'
import './AboutDialog.css'

/** Тексты Виктории */
const STEPS = [
  {
    title: 'Данные',
    text: '«Без внятного ТЗ результат ХЗ» — это моё отношение к любой работе. Сначала нужны корректные и понятные данные (или их источник), с которыми уже можно работать дальше.',
  },
  {
    title: 'Дизайн',
    text: 'Потом данные собираются в понятный и приятный визуал.',
  },
  {
    title: 'Автоматизация',
    text: 'Приходит туда, где есть ненужная рутина и уже стабильные процессы и/или материалы.',
  },
]

interface Props {
  open: boolean
  onClose: () => void
}

/** Всплывающее окно на нативном <dialog>: фокус внутри окна, Esc и клик по фону закрывают */
export function AboutDialog({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="about"
      aria-labelledby="about-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose() // клик по затемнённому фону
      }}
    >
      <div className="about__body">
        <button type="button" className="about__close" onClick={onClose} aria-label="Закрыть">
          ✕
        </button>
        <h2 className="about__title" id="about-title">Почему так</h2>
        <p className="about__lead">
          Селлер присылал мне на печать списки этикеток. Я спросила, как они считают, сколько печатать.
          Ответ: «Менеджер сидит и высчитывает вручную по данным из разных разделов кабинета селлера».
          С этого вопроса начался большой проект автоматизации для двух магазинов на WB, где по кнопкам
          в боте считались несколько типов поставок и заполнялся ROI за несколько минут вместо полудня.
        </p>
        <h3 className="about__h3">Почему кнопки в таком порядке</h3>
        <ol className="about__steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="about__num" aria-hidden="true">0{i + 1}</span>
              <div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  )
}
