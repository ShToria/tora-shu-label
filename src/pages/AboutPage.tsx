import { routeHref } from '../hooks/useRoute'

/** Черновик текста: формулировки Виктории из переписки, она их поправит */
const STEPS = [
  {
    title: 'Данные',
    text: '«Без внятного ТЗ результат ХЗ» — это моё отношение к любой работе. Сначала нужны корректные и понятные данные, с которыми уже можно работать дальше.',
  },
  {
    title: 'Дизайн',
    text: 'Потом данные собираются в понятный и приятный визуал.',
  },
  {
    title: 'Автоматизация',
    text: 'Приходит туда, где есть ненужная рутина и уже стабильные процессы или материалы.',
  },
]

export function AboutPage() {
  return (
    <article className="page-text" aria-labelledby="about-title">
      <h1 className="page-title" id="about-title">Описание</h1>
      <p className="page-text__lead">
        Селлер присылал мне на печать списки этикеток. Я спросила, как они считают, сколько печатать.
        Ответ: «Менеджер сидит и считает вручную». С этого вопроса началась автоматизация, которая
        считала поставку за ~2 минуты вместо полудня.
      </p>

      <h2 className="page-text__h2">Почему кнопки в таком порядке</h2>
      <ol className="page-text__steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="page-text__num" aria-hidden="true">0{i + 1}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <a className="button" href={routeHref('printer')}>К принтеру</a>
    </article>
  )
}
