import { useLang } from '../context/LanguageContext'
import './Footer.css'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-logo">{t.logo} 2026</p>
          <p className="footer-org">{f.org}</p>
        </div>
        <div className="footer-contact">
          <p>{f.address}</p>
          <p><a href={`mailto:${f.email}`}>{f.email}</a></p>
          <p>{f.phone}</p>
          <p><a href={`https://${f.website}`} target="_blank" rel="noopener">{f.website}</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 {t.logo}. All rights reserved.</p>
      </div>
    </footer>
  )
}
