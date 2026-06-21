import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Events', '/events'],
  ['Competition', '/competition'],
  ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={D.site.logo} alt="The Golden Bird Charitable Trust logo" />
          <span>
            <span className="bt">The Golden Bird</span>
            <span className="bs">Charitable Trust</span>
          </span>
        </Link>
        <nav className={'menu' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
          {links.map(([t, to]) => (
            <NavLink key={to} to={to} end={to === '/'}>{t}</NavLink>
          ))}
          <NavLink className="cta btn btn-gold" to="/competition">Register</NavLink>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  )
}
