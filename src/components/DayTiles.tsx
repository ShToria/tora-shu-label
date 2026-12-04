import type { CSSProperties } from 'react'
import './DayTiles.css'

interface Day {
  date: string
  /** Короткая дата для плиток на телефоне */
  short: string
  hours: number | null
  stages: string[]
}

/** Этапы дня одной фразой: «Первый; второй; третий.» */
const sentence = (stages: string[]) =>
  stages.map((s, i) => (i === 0 ? s : s[0].toLowerCase() + s.slice(1))).join('; ') + '.'

/** Время по дням: высота плитки пропорциональна часам, цвет темнеет с нагрузкой */
export function DayTiles({ days }: { days: Day[] }) {
  const max = Math.max(...days.map((d) => d.hours ?? 0))

  return (
    <div className="days" style={{ '--cols': days.length } as CSSProperties}>
      <ol className="days__tiles">
        {days.map((d) => {
          const load = d.hours === null ? 'now' : d.hours / max > 0.75 ? 'high' : d.hours / max > 0.4 ? 'mid' : 'low'
          const height = d.hours === null ? undefined : `calc(var(--tile-min) + (var(--tile-max) - var(--tile-min)) * ${d.hours / max})`
          return (
            <li key={d.date} className={`days__tile days__tile--${load}`} style={{ height }}>
              <span className="days__date">
                <span className="days__long">{d.date}</span>
                <span className="days__short" aria-hidden="true">{d.short}</span>
              </span>
              {d.hours === null ? (
                <b className="days__now">в работе</b>
              ) : (
                <b className="days__hours">
                  ≈{d.hours}
                  <small>ч</small>
                </b>
              )}
            </li>
          )
        })}
      </ol>

      <dl className="days__log">
        {days.map((d) => (
          <div key={d.date}>
            <dt>{d.date}</dt>
            <dd>{sentence(d.stages)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
