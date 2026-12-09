import { useEffect, useState } from 'react'

export interface Route {
  slug: string
}

function parse(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '')
  const parts = hash.split('/').filter(Boolean)
  if (parts[0] === 'doc' && parts[1]) return { slug: decodeURIComponent(parts[1]) }
  return { slug: 'overview' }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse())

  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
