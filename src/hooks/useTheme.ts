import { useState } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'label-app:theme'

/** Тема уже выставлена скриптом в index.html до загрузки React — читаем её оттуда */
function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // хранилище недоступно (приватный режим и т. п.) — тема просто не запомнится
    }
    setTheme(next)
  }

  return { theme, toggle }
}
