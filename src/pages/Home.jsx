import React from 'react'
import { Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import { Bird, I } from '../components/icons.jsx'
import EventCard from '../components/EventCard.jsx'

const stats = [['60+', 'Events held'], ['40', 'Volunteers'], ['5+', 'Districts served'], ['2020', 'Serving since']]
const mission = [
  [I.star, 'Talent & Dance', 'District and state-level singing and dance championships that put young performers on a real stage.'],
  [I.heart, 'Elder Care', 'Regular visits, celebrations and birthdays at old-age homes so our seniors never feel alone.'],
  [I.users, 'Women & Community', "Tailoring centres, women's empowerment and cultural meets across towns and villages."],
  [I.leaf, 'Culture & Nature', 'Festivals, plantation drives, yoga days and heritage programmes that bring people together.'],
]

export default function Home() {
  const recent = D.events.slice(0, 6)
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="birds">
          {[0, 3, 7].map((d, i) => (
            <div className="bird-fly" key={i} style={{ top: 12 + i * 16 + '%', animationDelay: -d + 's', animationDuration: 13 + i * 4 + 's' }}>
              <Bird size={26 + i * 8} color="rgba(245,221,146,.5)" />
            </div>
          ))}
        </div>
        <div className="wrap">
          <div>
            <span className="eyebrow light">A community that takes flight together</span>
            <h1>Where kindness learns to <span className="accent">fly</span> like a golden bird.</h1>
            <p className="lead">The Golden Bird Charitable Trust nurtures talent, culture and compassion — from dance championships for young stars to joyful days with our senior citizens.</p>
            <div className="hero-cta">
              <Link className="btn btn-gold" to="/competition">Join a Competition {I.arrow}</Link>
              <Link className="btn btn-ghost" to="/events">Explore Our Events</Link>
            </div>
            <div className="hero-badges">
              {stats.map(([n, l]) => (<div key={l}><b>{n}</b><small>{l}</small></div>))}
            </div>
          </div>
          <div className="hero-art"><div className="hero-disc"><img src={D.site.logo} alt="Golden Bird emblem" /></div></div>
        </div>
        <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none"><path fill="#fbf8ee" d="M0 40 C 240 70 480 10 720 28 C 960 46 1200 60 1440 30 L1440 60 L0 60 Z" /></svg>
      </section>

      {/* MISSION */}
      <section className="alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">What we do</span>
            <h2>Small wings, wide skies</h2>
            <p>Every programme we run is a feather in the same wing — lifting talent, dignity and joy across our communities.</p>
          </div>
          <div className="mission-grid">
            {mission.map(([ic, t, p]) => (
              <div className="mcard reveal" key={t}>
                <div className="ic">{ic}</div>
                <h3>{t}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT EVENTS */}
      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Latest happenings</span>
            <h2>Moments worth remembering</h2>
            <p>A glimpse of our most recent events. Tap any card to open its full photo gallery.</p>
          </div>
          <div className="events">
            {recent.map((e) => (<EventCard key={e.id} e={e} />))}
          </div>
          <div className="center"><Link className="btn btn-green" to="/events">View all {D.events.length} events {I.arrow}</Link></div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="alt">
        <div className="wrap">
          <div className="reg-aside reveal" style={{ textAlign: 'center', padding: '54px 30px' }}>
            <Bird size={44} color="rgba(245,221,146,.9)" />
            <h3 style={{ marginTop: 14, fontSize: '2rem' }}>Be part of the flock</h3>
            <p style={{ maxWidth: '52ch', margin: '10px auto 0' }}>Whether you want to perform, volunteer, or simply cheer our young stars on — there's a place for you with the Golden Bird family.</p>
            <div style={{ display: 'flex', gap: '.8rem', justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
              <Link className="btn btn-gold" to="/competition">Register for a Competition</Link>
              <Link className="btn btn-ghost" to="/contact">Contact the Team</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
