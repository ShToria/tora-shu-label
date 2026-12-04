import { routeHref } from '../hooks/useRoute'
import type { Route } from '../hooks/useRoute'
import { Logo } from './Logo'
import { SoundToggle } from './SoundToggle'
import { ThemeToggle } from './ThemeToggle'
import './Header.css'

const LINKS: { route: Route; label: string }[] = [
  { route: 'printer', label: 'Принтер' },
  { route: 'history', label: 'История' },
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
            <li key={l.route} className={l.route === 'printer' ? 'header__home' : undefined}>
              <a href={routeHref(l.route)} aria-current={route === l.route ? 'page' : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="header__tools">
          <SoundToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
