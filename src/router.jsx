import { useEffect, useState } from 'react'

// En liten hash-router: räcker gott för en mockup och fungerar på vilken statisk host som helst.
// Stöder #/sida och #/sida?s=sektion (scrollar till elementet med det id:t).
function readRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, query = ''] = raw.split('?')
  return { path: path || '/', section: new URLSearchParams(query).get('s'), key: raw }
}

export function scrollToId(id, behavior = 'smooth') {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 110
  window.scrollTo({ top: y, behavior })
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    if (!route.section) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    // Vänta tills sidan har renderats innan vi scrollar till sektionen
    const t = setTimeout(() => scrollToId(route.section), 80)
    return () => clearTimeout(t)
  }, [route.key, route.section])

  return route
}

export function Link({ to, children, onClick, ...rest }) {
  const href = `#${to}`
  const handleClick = (e) => {
    onClick?.(e)
    // Samma länk klickad igen: hashchange triggas inte, så scrolla själva
    if (!e.defaultPrevented && window.location.hash === href) {
      const section = new URLSearchParams(to.split('?')[1] ?? '').get('s')
      if (section) scrollToId(section)
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
