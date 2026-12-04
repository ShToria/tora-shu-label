import { useEffect, useRef, useState } from 'react'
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

/*
  Шапка: логотип слева, вкладки по центру, звук и тема — отдельной капсулой справа.
  На узких экранах, где все вкладки не помещаются, они складываются в меню за кнопкой-бургером,
  бургер стоит слева от капсулы: капсула остаётся у края, как на компьютере.
*/
export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLElement>(null)
  const close = () => setOpen(false)

  // Открытое меню закрывается кликом мимо и клавишей Escape
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="header">
      <nav ref={barRef} className={`header__bar${open ? ' is-open' : ''}`} aria-label="Основная навигация">
        <a className="header__logo" href={routeHref('printer')} aria-label="Viktoria Shu, на главную" onClick={close}>
          <Logo className="header__logo-mark" />
        </a>

        <ul className="header__links" id="header-menu">
          {LINKS.map((l) => (
            <li key={l.route}>
              <a href={routeHref(l.route)} aria-current={route === l.route ? 'page' : undefined} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="header__end">
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-controls="header-menu"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" />
          </button>
          <div className="header__tools">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  )
}
