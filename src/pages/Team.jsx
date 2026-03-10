import { useLang } from '../context/LanguageContext'
import './Page.css'
import './Team.css'

export default function Team() {
  const { t } = useLang()
  const { title, subtitle, members } = t.team

  return (
    <main className="page">
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-eyebrow">{t.logo} 2026</p>
          <h1 className="page-title">{title}</h1>
        </div>
      </div>

      <div className="page-body">
        <div className="page-inner">
          <p className="team-subtitle">{subtitle}</p>
          <div className="team-grid">
            {members.map(m => (
              <div key={m.name} className="team-card">
                <div className="team-avatar">
                  {m.name.replace(/^(პროფ\.|Prof\.|Dr\.)\s*/i, '').split(' ').slice(0,2).map(w=>w[0]).join('')}
                </div>
                <div className="team-info">
                  <h3 className="team-name">{m.name}</h3>
                  <p className="team-role">{m.role}</p>
                  <p className="team-org">{m.org}</p>
                  <p className="team-bio">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
