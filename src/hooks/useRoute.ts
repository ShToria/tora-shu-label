import { useEffect, useState } from 'react'

export type Route = 'printer' | 'about' | 'workflow' | 'stack'

const ROUTES: Route[] = ['printer', 'about', 'workflow', 'stack']

/** Адрес страницы в hash: #/about, #/workflow… Пустой hash — принтер.
 *  Hash не требует настройки сервера: на Vercel и локально работает одинаково. */
function readRoute(): Route {
  const name = window.location.hash.replace(/^#\/?/, '')
  return ROUTES.includes(name as Route) ? (name as Route) : 'printer'
}

export function routeHref(route: Route): string {
  return route === 'printer' ? '#/' : `#/${route}`
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
