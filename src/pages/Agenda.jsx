import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import './Page.css'
import './Agenda.css'

export default function Agenda() {
  const { t } = useLang()
  const { title, note, days } = t.agenda
  const [activeDay, setActiveDay] = useState(0)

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
          {note && <p className="agenda-note">{note}</p>}

          <div className="day-tabs">
            {days.map((d, i) => (
              <button
                key={d.day}
                className={`day-tab ${activeDay === i ? 'day-tab--active' : ''}`}
                onClick={() => setActiveDay(i)}
              >
                <span className="day-tab-name">{d.day}</span>
                <span className="day-tab-date">{d.date}</span>
              </button>
            ))}
          </div>

          <ul className="schedule">
            {days[activeDay].items.map(item => (
              <li key={item.time} className="schedule-item">
                <span className="schedule-time">{item.time}</span>
                <div className="schedule-content">
                  <span className="schedule-title">{item.title}</span>
                  {item.detail && <span className="schedule-detail">{item.detail}</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}
