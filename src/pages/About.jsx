import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import MemberCard from '../components/MemberCard.jsx'
import { I } from '../components/icons.jsx'

export default function About() {
  const groups = useMemo(() => {
    const g = []
    D.members.forEach((m) => { if (!g.includes(m.group)) g.push(m.group) })
    return ['All', ...g]
  }, [])
  const [tab, setTab] = useState('All')
  const list = D.members.filter((m) => tab === 'All' || m.group === tab)
  const withPhone = D.members.filter((m) => m.mob).length

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link> / About</div>
          <span className="eyebrow light">Our story &amp; our people</span>
          <h1>About The Golden Bird Charitable Trust</h1>
          <p>Since 2020, a dedicated family of teachers, homemakers and volunteers across Meerut, Moradabad, Bijnor, Muzaffarnagar and beyond has worked to lift talent, dignity and joy in their communities — through dance and music championships, elder-care visits, women's empowerment, and cultural celebrations.</p>
        </div>
      </section>

      {/* values */}
      <section>
        <div className="wrap">
          <div className="mission-grid">
            {[
              [I.star, 'Nurturing talent', 'We give young performers a real, encouraging stage to shine on.'],
              [I.heart, 'Caring for elders', 'We spend time, celebrate and share with senior citizens at old-age homes.'],
              [I.users, 'Empowering women', 'Tailoring centres and skill programmes that build independence.'],
              [I.leaf, 'Serving community', 'Festivals, yoga days, plantation drives and cultural meets for all.'],
            ].map(([ic, t, p]) => (
              <div className="mcard reveal" key={t}><div className="ic">{ic}</div><h3>{t}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* committee */}
      <section className="alt" id="committee">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">People we trust</span>
            <h2>The flock behind the Trust</h2>
            <p>Meet our {D.members.length} committee members across five zones. Phone numbers are listed beside each person ({withPhone} have shared a contact number).</p>
          </div>
          <div className="group-tabs reveal">
            {groups.map((g) => (
              <button key={g} className={tab === g ? 'on' : ''} onClick={() => setTab(g)}>{g}</button>
            ))}
          </div>
          <div className="members">
            {list.map((m, i) => (<MemberCard key={m.name + i} m={m} />))}
          </div>
          <p style={{ textAlign: 'center', color: 'var(--ink-soft)', marginTop: 30, fontSize: '.92rem' }}>
            Looking for a full contact directory? Visit the <Link to="/contact" style={{ color: 'var(--green-600)', fontWeight: 700 }}>Contact page</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
