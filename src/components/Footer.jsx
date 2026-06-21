import React from 'react'
import { Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import { Bird, I } from './icons.jsx'

export default function Footer() {
  return (
    <footer id="contact">
      <div className="birds"><div className="bird-fly" style={{ top: '18%', animationDuration: '20s' }}><Bird size={30} color="rgba(245,221,146,.18)" /></div></div>
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <img src={D.site.logo} alt="logo" />
              <b>The Golden Bird<br />Charitable Trust</b>
            </div>
            <p style={{ marginTop: 16, maxWidth: '36ch' }}>A non-profit trust spreading culture, compassion and care — one community at a time.</p>
            <div className="social">
              <a href={D.site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">{I.fb}</a>
              <a href={D.site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">{I.yt}</a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <Link className="fl" to="/about">About Us</Link>
            <Link className="fl" to="/events">Events</Link>
            <Link className="fl" to="/competition">Competition</Link>
            <Link className="fl" to="/contact">Contact</Link>
            <Link className="fl" to="/dmca">DMCA Policy</Link>
          </div>
          <div>
            <h4>Get in touch</h4>
            <a className="fl" href={'mailto:' + D.site.dmcaEmail}>{D.site.dmcaEmail}</a>
            <a className="fl" href={D.site.youtube} target="_blank" rel="noopener noreferrer">YouTube channel</a>
            <a className="fl" href={D.site.facebook} target="_blank" rel="noopener noreferrer">Facebook page</a>
          </div>
        </div>
        <div className="foot-bottom">© {new Date().getFullYear()} The Golden Bird Charitable Trust · Made with care for our community 🪶</div>
      </div>
    </footer>
  )
}
