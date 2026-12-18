import { useEffect, useState } from 'react'
import { Link } from '../router.jsx'
import { PLACE, QUICK_LINKS, todayStatus } from '../data.js'

const NAV = [
  { to: '/', label: 'Start' },
  { to: '/meny', label: 'Meny' },
  { to: '/om-oss', label: 'Om oss' },
]

export function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="Vinkällaren Vadstena, till startsidan">
      <span className="brand__name">Vinkällaren</span>
      <span className="brand__place">
        <i />
        {PLACE.town}
        <i />
      </span>
    </Link>
  )
}

export default function Header({ path }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      {/* Den lilla menyn */}
      <div className="topbar">
        <div className="topbar__inner">
          <p className="topbar__status">
            <span className="topbar__dot" aria-hidden="true" />
            {todayStatus()}
          </p>
          <nav className="topbar__links" aria-label="Snabblänkar">
            {QUICK_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="topbar__link">
                <span className="link-line">{l.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="site-header__inner">
        <Brand />

        <nav className="nav" aria-label="Huvudmeny">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav__link ${path === item.to ? 'is-active' : ''}`}
              aria-current={path === item.to ? 'page' : undefined}
            >
              <span className="link-line">{item.label}</span>
            </Link>
          ))}
        </nav>

        <Link to="/boka-bord" className={`btn btn--outline header-cta ${path === '/boka-bord' ? 'is-active' : ''}`}>
          Boka bord
        </Link>

        <button
          type="button"
          className="burger"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Stäng menyn' : 'Öppna menyn'}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-nav" className="mobile-nav" aria-hidden={!open}>
        <nav className="mobile-nav__links">
          {[...NAV, { to: '/boka-bord', label: 'Boka bord' }].map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              className={`mobile-nav__link ${path === item.to ? 'is-active' : ''}`}
              style={{ '--i': i }}
              tabIndex={open ? 0 : -1}
            >
              <span className="mobile-nav__num">0{i + 1}</span>
              <span className="link-line">{item.label}</span>
            </Link>
          ))}
        </nav>
        <nav className="mobile-nav__quick" aria-label="Snabblänkar">
          {QUICK_LINKS.map((l) => (
            <Link key={l.to} to={l.to} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span className="link-line">{l.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-nav__foot">
          <p>{PLACE.full}</p>
          <p>{todayStatus()}</p>
        </div>
      </div>
    </header>
  )
}
