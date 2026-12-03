import { routeHref } from '../hooks/useRoute'
import type { Route } from '../hooks/useRoute'
import { Logo } from './Logo'
import './Header.css'

const LINKS: { route: Route; label: string }[] = [
  { route: 'printer', label: 'Принтер' },
  { route: 'about', label: 'Описание' },
  { route: 'workflow', label: 'AI Workflow' },
  { route: 'stack', label: 'Стек' },
]

export function Header({ route }: { route: Route }) {
  return (
    <header className="header">
      <nav className="header__bar" aria-label="Основная навигация">
        <a className="header__logo" href={routeHref('printer')} aria-label="Viktoria Shu, на главную">
          <Logo className="header__logo-mark" />
        </a>
        <ul className="header__links">
          {LINKS.map((l) => (
            <li key={l.route}>
              <a href={routeHref(l.route)} aria-current={route === l.route ? 'page' : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="header__cta" href="https://t.me/toshtora" target="_blank" rel="noreferrer">
          Написать в Telegram
        </a>
      </nav>
    </header>
  )
}
