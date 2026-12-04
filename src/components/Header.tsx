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

type Menu = 'nav' | 'tools' | null

/*
  Шапка: логотип слева, вкладки по центру, звук и тема — отдельной капсулой справа.
  На телефоне вкладки остаются на виду, а звук и тема прячутся за кнопкой «⋯».
  Только на самых узких экранах, где не помещаются и вкладки, они уходят в меню за бургером.
*/
export function Header({ route }: { route: Route }) {
  const [menu, setMenu] = useState<Menu>(null)
  const barRef = useRef<HTMLElement>(null)
  const close = () => setMenu(null)
  const toggle = (m: Exclude<Menu, null>) => setMenu((cur) => (cur === m ? null : m))

  // Открытое меню закрывается кликом мимо шапки и клавишей Escape
  useEffect(() => {
    if (!menu) return
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setMenu(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(null)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  return (
    <header className="header">
      <nav
        ref={barRef}
        className={`header__bar${menu === 'nav' ? ' is-open' : ''}${menu === 'tools' ? ' tools-open' : ''}`}
        aria-label="Основная навигация"
      >
        <a className="header__logo" href={routeHref('printer')} aria-label="Viktoria Shu, на главную" onClick={close}>
          <Logo className="header__logo-mark" />
        </a>

        <ul className="header__links" id="header-menu">
          {LINKS.map((l) => (
            <li key={l.route} className={l.route === 'printer' ? 'header__home' : undefined}>
              <a href={routeHref(l.route)} aria-current={route === l.route ? 'page' : undefined} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="header__end">
          <button
            type="button"
            className="header__icon-btn header__burger"
            aria-expanded={menu === 'nav'}
            aria-controls="header-menu"
            aria-label={menu === 'nav' ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => toggle('nav')}
          >
            <span className="header__burger-lines" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="header__icon-btn header__more"
            aria-expanded={menu === 'tools'}
            aria-controls="header-tools"
            aria-label={menu === 'tools' ? 'Скрыть настройки звука и темы' : 'Настройки звука и темы'}
            onClick={() => toggle('tools')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="5.5" cy="12" r="1.7" />
              <circle cx="12" cy="12" r="1.7" />
              <circle cx="18.5" cy="12" r="1.7" />
            </svg>
          </button>
          <div className="header__tools" id="header-tools">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  )
}
