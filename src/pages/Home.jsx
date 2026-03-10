import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import './Home.css'

export default function Home() {
  const { t } = useLang()
  const h = t.home

  return (
    <main className="home">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-tag">{h.tag}</p>
          <h1 className="hero-title">{h.title}</h1>
          <p className="hero-sub">{h.subtitle}</p>
          <div className="hero-actions">
            <Link to="/attend" className="btn-primary">{h.cta_attend}</Link>
            <Link to="/agenda" className="btn-outline">{h.cta_program}</Link>
          </div>
        </div>
        <div className="hero-bar">
          {h.stats.map(s => (
            <div key={s.label} className="stat">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="highlights">
        <div className="section-inner">
          <div className="highlights-grid">
            {h.highlights.map(hl => (
              <div key={hl.title} className="highlight-card">
                <span className="highlight-icon">{hl.icon}</span>
                <h3 className="highlight-title">{hl.title}</h3>
                <p className="highlight-body">{hl.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className="cta-band">
        <div className="section-inner cta-band-inner">
          <div>
            <h2 className="cta-band-title">{t.logo} 2026</h2>
            <p className="cta-band-sub">New Hospitals Clinic · Krtsanisi St. 12 · Tbilisi, Georgia</p>
          </div>
          <Link to="/attend" className="btn-primary btn-lg">{h.cta_attend}</Link>
        </div>
      </section>

    </main>
  )
}
