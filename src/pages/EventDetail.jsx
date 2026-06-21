import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import { I, Bird } from '../components/icons.jsx'

export default function EventDetail() {
  const { id } = useParams()
  const idx = D.events.findIndex((e) => String(e.id) === String(id))
  const e = D.events[idx]
  const [zoom, setZoom] = useState(null)

  useEffect(() => {
    const onKey = (ev) => { if (ev.key === 'Escape') setZoom(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!e) {
    return (
      <section className="phead"><div className="wrap">
        <h1>Event not found</h1>
        <p><Link to="/events" style={{ color: 'var(--gold-300)', fontWeight: 700 }}>Back to all events</Link></p>
      </div></section>
    )
  }

  const prev = D.events[idx + 1]
  const next = D.events[idx - 1]

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link> / <Link to="/events">Events</Link> / {e.title.slice(0, 40)}{e.title.length > 40 ? '…' : ''}</div>
          <div className="detail-head">
            <span className="pill">📅 {e.date}</span>
            {e.gallery.length > 0 && <span className="pill">{I.cam} {e.gallery.length} photos</span>}
          </div>
          <h1>{e.title}</h1>
          {e.body && <p className="detail-body" style={{ color: 'rgba(255,255,255,.85)' }}>{e.body}</p>}
        </div>
      </section>

      <section>
        <div className="wrap">
          <Link className="backlink" to="/events">{I.back} All events</Link>

          {e.note && <div className="note">ℹ️ {e.note}</div>}

          {e.gallery.length > 0 ? (
            <div className="gallery">
              {e.gallery.map((src, i) => (
                <img key={i} loading="lazy" src={src} alt={e.title + ' photo ' + (i + 1)} onClick={() => setZoom(src)} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--ink-soft)' }}>
              {e.featured ? (
                <img src={e.featured} alt={e.title} style={{ maxWidth: 440, borderRadius: 16, margin: '0 auto 18px', boxShadow: 'var(--shadow)' }} />
              ) : (
                <div style={{ margin: '0 auto 14px', display: 'inline-block' }}><Bird size={60} color="var(--green-500)" /></div>
              )}
              <p>This post links to a video or external page on the Trust's channels.</p>
            </div>
          )}

          <div style={{ marginTop: 30 }}>
            <a className="vid" href={e.url} target="_blank" rel="noopener noreferrer">View this event on the original site {I.arrow}</a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: 40, flexWrap: 'wrap' }}>
            {prev ? <Link className="btn btn-green" to={'/events/' + prev.id}>{I.back} Previous</Link> : <span />}
            {next ? <Link className="btn btn-green" to={'/events/' + next.id}>Next {I.arrow}</Link> : <span />}
          </div>
        </div>
      </section>

      {zoom && (
        <div className="zoom" onClick={() => setZoom(null)}><img src={zoom} alt="" /></div>
      )}
    </>
  )
}
