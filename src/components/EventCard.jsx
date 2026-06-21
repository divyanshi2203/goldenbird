import React from 'react'
import { Link } from 'react-router-dom'
import { Bird, I } from './icons.jsx'

export default function EventCard({ e }) {
  return (
    <Link className="ev reveal" to={'/events/' + e.id}>
      <div className="ev-img">
        {e.featured ? (
          <img loading="lazy" src={e.featured} alt={e.title} />
        ) : (
          <div className="ev-ph"><Bird size={54} color="rgba(255,255,255,.7)" /></div>
        )}
        <span className="ev-date">{e.date}</span>
        {e.gallery.length > 0 && <span className="ev-count">{I.cam}{e.gallery.length}</span>}
      </div>
      <div className="ev-body">
        <h3>{e.title}</h3>
        <span className="ev-more">View event {I.arrow}</span>
      </div>
    </Link>
  )
}
