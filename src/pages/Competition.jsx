import React from 'react'
import { Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import { Bird, I } from '../components/icons.jsx'

// Registration coordinators — drawn from the committee data (people who listed a phone).
const coordinators = D.members.filter((m) => m.mob && /Coordinator|Chairman|Secretary/i.test(m.role)).slice(0, 4)

export default function Competition() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link> / Competition</div>
          <span className="eyebrow light">प्रतिभा खोज नृत्य प्रतियोगिता</span>
          <h1>Talent Search Dance Competition</h1>
          <p>The Trust's flagship championship — a friendly, encouraging stage open to every age group and dance style. Register by contacting one of our coordinators below.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="comp">
            <div className="infocard reveal">
              <h3>Dance Groups</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Choose the style that suits the performer:</p>
              <div className="chip-grid">
                {D.danceGroups.map((g) => (<span className="chip" key={g}>{g}</span>))}
              </div>
            </div>
            <div className="infocard reveal">
              <h3>Age Groups</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Categories run from toddlers to seniors:</p>
              <div className="chip-grid">
                {D.ageGroups.map((g) => (<span className="chip" key={g}>{g}</span>))}
              </div>
            </div>
          </div>

          <div className="reg-aside reveal" style={{ marginTop: 28, padding: '40px' }}>
            <Bird size={40} color="rgba(245,221,146,.9)" />
            <h3 style={{ marginTop: 14 }}>How to register</h3>
            <p>To enter, please call or message one of our coordinators with the participant's name, parent's name, age group and chosen dance style. They'll share the venue, date and schedule.</p>
            <ul>
              {coordinators.map((c) => (
                <li key={c.name}>
                  <span className="dot">{I.phone}</span>
                  <span><b>{c.name}</b> — {c.role}{c.addr ? ', ' + c.addr : ''}: <a href={'tel:' + c.mob} style={{ color: 'var(--gold-300)', fontWeight: 700 }}>{c.mob}</a></span>
                </li>
              ))}
              <li>
                <span className="dot">{I.mail}</span>
                <span>Email: <a href={'mailto:' + D.site.dmcaEmail} style={{ color: 'var(--gold-300)', fontWeight: 700 }}>{D.site.dmcaEmail}</a></span>
              </li>
            </ul>
          </div>

          <p style={{ textAlign: 'center', color: 'var(--ink-soft)', marginTop: 26 }}>
            See past championships in our <Link to="/events" style={{ color: 'var(--green-600)', fontWeight: 700 }}>Events gallery</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
