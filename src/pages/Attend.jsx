import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import './Page.css'
import './Attend.css'

const EMPTY = { name: '', email: '', phone: '', org: '', spec: '' }

export default function Attend() {
  const { t } = useLang()
  const a = t.attend

  const [step, setStep]         = useState(1)
  const [selected, setSelected] = useState(null)
  const [form, setForm]         = useState(EMPTY)
  const [errors, setErrors]     = useState({})

  const ticket = a.tickets.find(tk => tk.id === selected)

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name  = true
    if (!form.email.trim() || !form.email.includes('@')) e.email = true
    if (!form.org.trim())   e.org   = true
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStep(3)
  }

  const bind = (key) => ({
    value: form[key],
    onChange: e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: false })) },
    className: `field-input${errors[key] ? ' field-input--err' : ''}`,
  })

  return (
    <main className="page">
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-eyebrow">{a.eyebrow || `${t.logo} 2026`}</p>
          <h1 className="page-title">{a.title}</h1>
        </div>
      </div>

      <div className="page-body">
        <div className="page-inner attend-inner">

          {/* Step bar */}
          {step < 3 && (
            <div className="steps">
              {a.steps.map((label, i) => (
                <div key={label} className={`step ${step === i+1 ? 'step--active' : ''} ${step > i+1 ? 'step--done' : ''}`}>
                  <span className="step-num">{step > i+1 ? '✓' : i+1}</span>
                  <span className="step-label">{label}</span>
                  {i < a.steps.length - 1 && <span className="step-rule" />}
                </div>
              ))}
            </div>
          )}

          {/* Step 1 */}
          {step === 1 && (
            <>
              <p className="attend-subtitle">{a.subtitle}</p>
              <div className="ticket-grid">
                {a.tickets.map(tk => (
                  <button
                    key={tk.id}
                    type="button"
                    className={`ticket-card ${selected === tk.id ? 'ticket-card--on' : ''}`}
                    onClick={() => setSelected(tk.id)}
                  >
                    <div className="tc-top">
                      <span className="tc-label">{tk.label}</span>
                      <span className="tc-price">{tk.price}</span>
                    </div>
                    <span className="tc-note">{tk.note}</span>
                    <span className={`tc-radio ${selected === tk.id ? 'tc-radio--on' : ''}`} />
                  </button>
                ))}
              </div>
              <div className="step-actions">
                <button className="btn-primary" disabled={!selected} onClick={() => setStep(2)} type="button">
                  Continue →
                </button>
              </div>
            </>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <>
              <div className="ticket-summary">
                <div>
                  <span className="ts-label">{a.form.ticket}</span>
                  <span className="ts-value">{ticket?.label} — {ticket?.price}</span>
                </div>
                <button className="ts-change" type="button" onClick={() => setStep(1)}>{a.form.change}</button>
              </div>

              <form className="reg-form" onSubmit={handleSubmit} noValidate>
                <h2 className="form-heading">{a.steps[1]}</h2>
                <div className="form-grid">
                  <div className="field">
                    <label className="field-label">{a.form.name} *</label>
                    <input type="text" required {...bind('name')} />
                    {errors.name  && <span className="field-err">{a.form.required}</span>}
                  </div>
                  <div className="field">
                    <label className="field-label">{a.form.email} *</label>
                    <input type="email" required {...bind('email')} />
                    {errors.email && <span className="field-err">{a.form.emailInvalid}</span>}
                  </div>
                  <div className="field">
                    <label className="field-label">{a.form.phone}</label>
                    <input type="tel" {...bind('phone')} />
                  </div>
                  <div className="field">
                    <label className="field-label">{a.form.org} *</label>
                    <input type="text" required {...bind('org')} />
                    {errors.org   && <span className="field-err">{a.form.required}</span>}
                  </div>
                  <div className="field field--full">
                    <label className="field-label">{a.form.spec}</label>
                    <input type="text" {...bind('spec')} />
                  </div>
                </div>
                <div className="step-actions">
                  <button type="button" className="btn-outline-dark" onClick={() => setStep(1)}>← Back</button>
                  <button type="submit" className="btn-primary">{a.form.submit}</button>
                </div>
              </form>
            </>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="success">
              <div className="success-icon">✓</div>
              <h2 className="success-title">{a.successTitle}</h2>
              <p className="success-body">{a.successBody}</p>
              <div className="success-summary">
                <div className="sr"><span>{a.form.name}</span><span>{form.name}</span></div>
                <div className="sr"><span>{a.form.email}</span><span>{form.email}</span></div>
                {form.org && <div className="sr"><span>{a.form.org}</span><span>{form.org}</span></div>}
                <div className="sr sr--highlight"><span>{a.form.ticket}</span><span>{ticket?.label} — {ticket?.price}</span></div>
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  )
}
