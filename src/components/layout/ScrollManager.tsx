import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** À chaque navigation : défile jusqu'à l'ancre (#services…) ou remonte en haut de page. */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}
