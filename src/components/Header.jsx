import { useState } from 'react'
import Logo from './Logo'
import { useCart } from '../hooks/useCart'
import Link from '../router/Link'
import NavLink from '../router/NavLink'
import { useHashRoute } from '../router/useHashRoute'

export default function Header() {
  const path = useHashRoute()
  const { totals } = useCart()
  // The menu is "open" only for the page it was opened on, so it closes by itself on navigation.
  const [openOn, setOpenOn] = useState(null)
  const menuOpen = openOn === path

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Pets – home">
          <Logo />
        </Link>

        <nav id="main-nav" className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/food">Food</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-link" aria-label={`Cart, ${totals.count} items`}>
            <span aria-hidden="true">🛒</span>
            {totals.count > 0 && (
              <span className="cart-link__count" key={totals.count}>
                {totals.count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className={`burger ${menuOpen ? 'is-open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setOpenOn(menuOpen ? null : path)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
