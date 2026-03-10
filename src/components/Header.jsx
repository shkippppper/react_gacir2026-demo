import { NavLink } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import './Header.css'

export default function Header() {
  const { t, toggle, lang } = useLang()
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="header-logo">
          <span className={lang === 'ka' ? 'logo-geo' : ''}>{t.logo}</span>
          <span className="logo-year">2026</span>
        </NavLink>

        <nav className="header-nav">
          <NavLink to="/conference" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{t.nav.conference}</NavLink>
          <NavLink to="/agenda"     className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{t.nav.agenda}</NavLink>
          <NavLink to="/team"       className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{t.nav.team}</NavLink>
          <NavLink to="/attend"     className={({ isActive }) => `nav-link nav-link--cta${isActive ? ' active' : ''}`}>{t.nav.attend}</NavLink>
        </nav>

        <button className="lang-btn" onClick={toggle}>
          <span className={lang === 'en' ? 'active' : ''}>EN</span>
          <span className="divider">|</span>
          <span className={lang === 'ka' ? 'active' : ''}>KA</span>
        </button>
      </div>
    </header>
  )
}
