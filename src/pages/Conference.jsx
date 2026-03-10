import { useLang } from '../context/LanguageContext'
import './Page.css'
import './Conference.css'

export default function Conference() {
  const { t } = useLang()
  const c = t.conference

  return (
    <main className="page">
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-eyebrow">{t.logo} 2026</p>
          <h1 className="page-title">{c.title}</h1>
        </div>
      </div>

      <div className="page-body">
        <div className="page-inner">

          <div className="conf-layout">
            <div className="conf-main">
              <p className="conf-text">{c.description}</p>
              <p className="conf-text">{c.description2}</p>

              <h2 className="conf-section-title">{c.topics_title}</h2>
              <ul className="topics-list">
                {c.topics.map(topic => (
                  <li key={topic} className="topics-item">
                    <span className="topics-dot" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="conf-sidebar">
              <div className="info-card">
                {c.facts.map(f => (
                  <div key={f.label} className="info-row">
                    <span className="info-label">{f.label}</span>
                    <span className="info-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>

        </div>
      </div>
    </main>
  )
}
