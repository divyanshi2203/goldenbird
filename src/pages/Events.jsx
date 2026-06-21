import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import EventCard from '../components/EventCard.jsx'

export default function Events() {
  const [q, setQ] = useState('')
  const [n, setN] = useState(12)
  const filtered = D.events.filter((e) => e.title.toLowerCase().includes(q.toLowerCase()))
  const shown = filtered.slice(0, n)
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link> / Events</div>
          <span className="eyebrow light">Our journey</span>
          <h1>Events &amp; Gallery</h1>
          <p>Browse all {D.events.length} events — championships, celebrations, elder-care visits, yoga days and community meets. Click any card to open its full photo gallery.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="toolbar">
            <input value={q} onChange={(e) => { setQ(e.target.value); setN(12) }} placeholder="Search events…  e.g. dance, Moradabad, yoga, birthday" />
          </div>
          <div className="events">
            {shown.map((e) => (<EventCard key={e.id} e={e} />))}
          </div>
          {n < filtered.length && (
            <div className="center"><button className="btn btn-green" onClick={() => setN(n + 12)}>Load more events</button></div>
          )}
          {filtered.length === 0 && <p style={{ textAlign: 'center', color: 'var(--ink-soft)' }}>No events match “{q}”.</p>}
        </div>
      </section>
    </>
  )
}
