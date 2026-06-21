import React from 'react'
import { I } from './icons.jsx'

export const initials = (n) => n.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export default function MemberCard({ m }) {
  return (
    <div className="mem reveal">
      {m.photo ? (
        <img className="mem-photo" loading="lazy" src={m.photo} alt={m.name} />
      ) : (
        <div className="mem-ph"><span className="ini">{initials(m.name)}</span><span className="tagph">Golden Bird</span></div>
      )}
      <div className="mem-body">
        <h3>{m.name}</h3>
        <span className="mem-role">{m.role}</span>
        <div className="mem-meta">
          {m.desig && <div>🎯 <span>{m.desig}</span></div>}
          {m.addr && <div>📍 <span>{m.addr}</span></div>}
          {m.mob && <div>📞 <a href={'tel:' + m.mob}>{m.mob}</a></div>}
        </div>
        {m.video && (
          <div className="mem-foot">
            <a className="vid" href={m.video} target="_blank" rel="noopener noreferrer">{I.play} Watch introduction</a>
          </div>
        )}
      </div>
    </div>
  )
}
