import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/payment', label: 'Book & pay' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close menu whenever the route changes
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Lock background scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close menu with Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="topbar">
      <div className="topbar__inner shell">
        <NavLink
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path
                d="M12 2 L12 22 M2 12 L22 12"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <span className="brand__name">
            Firstaidhealth
          </span>
        </NavLink>

        <a
          href="tel:+2347048967352"
          className="topbar__hotline"
        >
          Emergency line <span>07048967352</span>
        </a>

        <button
          type="button"
          className={`hamburger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="site-menu"
        className={`menu-overlay ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <ul className="menu-overlay__links">
          {LINKS.map((link, index) => (
            <li
              key={link.to}
              style={{
                transitionDelay: open
                  ? `${index * 40}ms`
                  : '0ms',
              }}
            >
              <NavLink
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive ? 'is-active' : ''
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="menu-overlay__footer">
          <a
            href="tel:+23470489673520"
            className="menu-overlay__hotline"
          >
            07048967352 — 24/7 emergency line
          </a>

          <NavLink
            to="/payment"
            className="btn btn-primary"
            onClick={() => setOpen(false)}
          >
            Book a service
          </NavLink>
        </div>
      </nav>
    </header>
  )
}