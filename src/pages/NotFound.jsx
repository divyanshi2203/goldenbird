import React from 'react'
import { Link } from 'react-router-dom'
import { Bird, I } from '../components/icons.jsx'

export default function NotFound() {
  return (
    <section className="phead" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <div className="wrap" style={{ textAlign: 'center' }}>
        <Bird size={64} color="rgba(245,221,146,.9)" />
        <h1 style={{ marginTop: 16 }}>This bird flew off course</h1>
        <p style={{ margin: '0 auto' }}>The page you're looking for isn't here.</p>
        <div style={{ marginTop: 24 }}>
          <Link className="btn btn-gold" to="/">Back home {I.arrow}</Link>
        </div>
      </div>
    </section>
  )
}
