import React from 'react'
import { Link } from 'react-router-dom'
import { SITE_DATA as D } from '../data.js'
import { I } from '../components/icons.jsx'

export default function Contact() {
  const withPhone = D.members.filter((m) => m.mob)
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link> / Contact</div>
          <span className="eyebrow light">Reach the team</span>
          <h1>Contact &amp; Directory</h1>
          <p>The Golden Bird Charitable Trust doesn't use a contact form — reach us directly by email or on social media, or call any committee member listed in the directory below.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="contact-grid">
            <div className="ccard reveal">
              <div className="ic">{I.mail}</div>
              <h3>Email</h3>
              <a href={'mailto:' + D.site.dmcaEmail}>{D.site.dmcaEmail}</a>
              <p>For general enquiries, registrations and copyright notices.</p>
            </div>
            <div className="ccard reveal">
              <div className="ic">{I.users}</div>
              <h3>Find us online</h3>
              <a href={D.site.facebook} target="_blank" rel="noopener noreferrer">Facebook page ↗</a>
              <a href={D.site.youtube} target="_blank" rel="noopener noreferrer">YouTube channel ↗</a>
            </div>
          </div>

          <div className="sec-head reveal" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Call a committee member</span>
            <h2>Member directory</h2>
            <p>{withPhone.length} members have shared a phone number. Tap any number to call.</p>
          </div>

          <table className="dirtable">
            <thead>
              <tr><th>Name</th><th>Role</th><th>Committee</th><th>Location</th><th>Phone</th></tr>
            </thead>
            <tbody>
              {withPhone.map((m, i) => (
                <tr key={m.name + i}>
                  <td data-label="Name" className="nm">{m.name}</td>
                  <td data-label="Role" className="rl">{m.role}{m.desig ? ' · ' + m.desig : ''}</td>
                  <td data-label="Committee">{m.group}</td>
                  <td data-label="Location">{m.addr || '—'}</td>
                  <td data-label="Phone"><a href={'tel:' + m.mob}>{m.mob}</a></td>
                </tr>
              ))}
            </tbody>
          </table>

          <p style={{ textAlign: 'center', color: 'var(--ink-soft)', marginTop: 26 }}>
            Photos and full profiles of every member are on the <Link to="/about" style={{ color: 'var(--green-600)', fontWeight: 700 }}>About page</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
